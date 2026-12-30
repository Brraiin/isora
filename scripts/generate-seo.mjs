import { copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import ts from "typescript";
import { validateClaimDisplayOrder } from "./claim-order.mjs";
import {
  buildBlogSitemapEntries,
  htmlEscape,
  loadBlogConfig,
  loadBlogPosts,
  renderBlogAssets,
  renderBlogSummaryForLlms,
  renderSitemapEntries,
  slugify,
} from "./blog-utils.mjs";
import { renderFaviconLinks } from "./favicon-links.mjs";
import { renderStaticHeader, renderStaticHeaderCss } from "./static-header.mjs";
import { SITE_URL, getClaimModifiedDate, getLinkedClaimsUpdatedAt, latestEditorialDate } from "./seo-utils.mjs";
import { renderEditorialMethodHtml } from "./editorial-method.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const publicDir = join(root, "public");
const publicWellKnownDir = join(publicDir, ".well-known");
const publicClaimsDir = join(publicDir, "fiches");
const publicLexiconDir = join(publicDir, "lexique");
const publicMethodDir = join(publicDir, "methode");
const indexFile = join(root, "index.html");
const siteMetadataFile = join(root, "src", "data", "site-metadata.ts");
const sourceFile = join(root, "src", "data", "claims.ts");
const lexiconFile = join(root, "src", "data", "lexicon.ts");
const homeBlogUpdatesFile = join(root, "src", "data", "blog-updates.ts");
const manualClaimUpdatesFile = join(root, "src", "data", "manual-claim-updates.json");
const logoFile = join(root, "src", "assets", "isora.svg");
const tempFile = join(root, "node_modules", ".cache", "isora-claims.mjs");
const lexiconTempFile = join(root, "node_modules", ".cache", "isora-lexicon.mjs");
const siteUrl = SITE_URL;
const generatedAt = new Date().toISOString();
// Advance only when the public templates or methodology change, never on every build.
const seoReleaseDate = "2026-10-06";
const blogConfig = await loadBlogConfig();
if (blogConfig.siteUrl !== siteUrl) {
  throw new Error(`Le domaine du blog doit correspondre au domaine public ${siteUrl}.`);
}
const blogPosts = await loadBlogPosts();
const manualClaimUpdates = JSON.parse(await readFile(manualClaimUpdatesFile, "utf8"));

function textLine(value) {
  return String(value).replace(/\s+/g, " ").trim();
}

function slugPath(value) {
  return encodeURIComponent(String(value));
}

function truncateDescription(value, maxLength = 158) {
  const text = textLine(value);
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 1).trim()}…`;
}

await mkdir(publicDir, { recursive: true });
await mkdir(publicWellKnownDir, { recursive: true });
await mkdir(dirname(tempFile), { recursive: true });

const source = await readFile(sourceFile, "utf8");
const transpiled = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.ESNext,
    target: ts.ScriptTarget.ES2022,
    verbatimModuleSyntax: false,
  },
}).outputText;

await writeFile(tempFile, transpiled, "utf8");
const { claims, domains, tagLabels } = await import(`${pathToFileURL(tempFile).href}?t=${Date.now()}`);
await rm(tempFile, { force: true });

const claimDisplayOrder = JSON.parse(await readFile(join(root, "src", "data", "claim-display-order.json"), "utf8"));
validateClaimDisplayOrder(claims, claimDisplayOrder);
const claimDisplayRanks = new Map(claimDisplayOrder.map((id, index) => [id, index]));
const editorialClaims = [...claims].sort((left, right) =>
  (claimDisplayRanks.get(left.id) ?? Infinity) - (claimDisplayRanks.get(right.id) ?? Infinity) || 0,
);

const lexiconSource = await readFile(lexiconFile, "utf8");
const lexiconTranspiled = ts.transpileModule(lexiconSource, {
  compilerOptions: {
    module: ts.ModuleKind.ESNext,
    target: ts.ScriptTarget.ES2022,
    verbatimModuleSyntax: false,
  },
}).outputText;

await writeFile(lexiconTempFile, lexiconTranspiled, "utf8");
const { getLexiconMatches, lexiconEntries, lexiconNotice } = await import(
  `${pathToFileURL(lexiconTempFile).href}?t=${Date.now()}`,
);
await rm(lexiconTempFile, { force: true });

const counts = {
  total: claims.length,
  hommes: claims.filter((claim) => claim.side === "hommes").length,
  femmes: claims.filter((claim) => claim.side === "femmes").length,
  sources: new Set(
    claims.flatMap((claim) => [
      claim.source.url,
      ...(claim.additionalSources?.map((sourceItem) => sourceItem.url) ?? []),
    ]),
  ).size,
};

const lexiconCategoryLabels = {
  repere: "Repère",
  opposition: "Opposition à un combat",
  haine: "Haine de sexe",
  methode: "Méthode",
  angle: "Angle d'analyse",
};

function getLexiconCategoryLabel(category) {
  return lexiconCategoryLabels[category] ?? category;
}

function renderVocabularyHtml(value, locale = "fr") {
  const text = String(value ?? "");
  const matches = getLexiconMatches(text, locale);

  if (matches.length === 0) return htmlEscape(text);

  const tooltip = locale === "fr" ? "Voir la définition dans le lexique" : "View the definition in the lexicon";
  const parts = [];
  let lastIndex = 0;

  for (const match of matches) {
    if (match.start > lastIndex) {
      parts.push(htmlEscape(text.slice(lastIndex, match.start)));
    }

    parts.push(
      `<a class="lexicon-term" href="/lexique/#${htmlEscape(match.entry.slug)}" aria-label="${htmlEscape(
        `${match.text} — ${tooltip}`,
      )}" data-tooltip="${htmlEscape(tooltip)}">${htmlEscape(match.text)}</a>`,
    );
    lastIndex = match.end;
  }

  if (lastIndex < text.length) {
    parts.push(htmlEscape(text.slice(lastIndex)));
  }

  return parts.join("");
}

function getClaimTranslation(claim, locale) {
  return claim.translations?.[locale] ?? {};
}

function normalizeUrlForMatch(value) {
  if (!value) return "";

  try {
    const url = new URL(String(value));
    url.hash = "";
    const sortedParams = [...url.searchParams.entries()].sort(([leftKey, leftValue], [rightKey, rightValue]) =>
      `${leftKey}=${leftValue}`.localeCompare(`${rightKey}=${rightValue}`),
    );
    url.search = "";
    sortedParams.forEach(([key, paramValue]) => url.searchParams.append(key, paramValue));
    return url.toString().replace(/\/$/, "");
  } catch {
    return textLine(value).replace(/#.*$/, "").replace(/\/$/, "");
  }
}

const claimById = new Map(claims.map((claim) => [claim.id, claim]));
const claimIdsBySourceUrl = new Map();

for (const claim of claims) {
  for (const sourceItem of [claim.source, ...(claim.additionalSources ?? [])]) {
    const sourceUrl = normalizeUrlForMatch(sourceItem.url);
    if (!sourceUrl) continue;

    const claimIds = claimIdsBySourceUrl.get(sourceUrl) ?? [];
    claimIds.push(claim.id);
    claimIdsBySourceUrl.set(sourceUrl, claimIds);
  }
}

function getRelatedClaimIdsForPost(post) {
  const relatedIds = new Set();

  for (const claimId of post.relatedClaimIds ?? []) {
    if (claimById.has(claimId)) {
      relatedIds.add(claimId);
    }
  }

  for (const sourceItem of post.sources ?? []) {
    const sourceUrl = normalizeUrlForMatch(sourceItem.url);
    const matchingClaimIds = claimIdsBySourceUrl.get(sourceUrl) ?? [];
    matchingClaimIds.forEach((claimId) => relatedIds.add(claimId));
  }

  return [...relatedIds];
}

function buildHomeBlogUpdates() {
  const updatesByClaimId = new Map();

  for (const post of blogPosts) {
    for (const claimId of getRelatedClaimIdsForPost(post)) {
      const claim = claimById.get(claimId);
      if (!claim) continue;

      const update = {
        claimId,
        side: claim.side,
        claimTitle: claim.title,
        claimMetric: claim.metric,
        blogTitle: post.title,
        blogUrl: `/blog/${post.slug}/`,
        date: post.date,
        updatedAt: getLinkedClaimsUpdatedAt(post),
      };
      const current = updatesByClaimId.get(claimId);

      if (!current || String(update.updatedAt).localeCompare(String(current.updatedAt)) > 0) {
        updatesByClaimId.set(claimId, update);
      }
    }
  }

  return [...updatesByClaimId.values()].sort((left, right) => {
    const byUpdate = String(right.updatedAt).localeCompare(String(left.updatedAt));
    return byUpdate || left.claimTitle.localeCompare(right.claimTitle, "fr");
  });
}

function renderHomeBlogUpdatesModule(updates) {
  return `// This file is generated by scripts/generate-seo.mjs. Do not edit by hand.
export type HomeBlogUpdate = {
  claimId: string;
  side: "hommes" | "femmes";
  claimTitle: string;
  claimMetric: string;
  blogTitle: string;
  blogUrl: string;
  date: string;
  updatedAt: string;
};

export const homeBlogUpdates = ${JSON.stringify(updates, null, 2)} as const satisfies readonly HomeBlogUpdate[];
`;
}

function buildClaimUpdatesById(updates) {
  const updatesByClaimId = new Map();

  for (const update of updates) {
    if (!claimById.has(update.claimId)) continue;
    const claimUpdates = updatesByClaimId.get(update.claimId) ?? [];
    claimUpdates.push(update);
    updatesByClaimId.set(
      update.claimId,
      claimUpdates.sort((left, right) => String(right.updatedAt).localeCompare(String(left.updatedAt))),
    );
  }

  return updatesByClaimId;
}

function isSourceUpdate(update) {
  return !String(update.blogUrl).startsWith("/blog/");
}

function hasIdentifiableSourceLabel(sourceItem) {
  const label = textLine(sourceItem.label ?? "");
  if (label.length < 12) return false;

  const normalizedLabel = label.toLocaleLowerCase("fr-FR");
  const normalizedPublisher = textLine(sourceItem.publisher ?? "").toLocaleLowerCase("fr-FR");
  const normalizedDate = textLine(sourceItem.date ?? "").toLocaleLowerCase("fr-FR");

  return normalizedLabel !== normalizedPublisher && normalizedLabel !== normalizedDate;
}

function assertClaimSourceLabels() {
  const incompleteSources = [];

  for (const claim of claims) {
    for (const sourceItem of [claim.source, ...(claim.additionalSources ?? [])]) {
      if (!hasIdentifiableSourceLabel(sourceItem)) {
        incompleteSources.push(`${claim.id}: ${sourceItem.url}`);
      }
    }
  }

  if (incompleteSources.length > 0) {
    throw new Error(
      [
        "Chaque source de fiche doit avoir un label visible et identifiable, pas seulement un editeur ou une date.",
        ...incompleteSources.map((item) => `- ${item}`),
      ].join("\n"),
    );
  }
}

function assertManualClaimUpdateSources(updates) {
  const missingSources = [];
  const weakSourceLabels = [];

  for (const update of updates) {
    if (!isSourceUpdate(update)) continue;

    const claim = claimById.get(update.claimId);
    if (!claim) {
      missingSources.push(`${update.claimId}: fiche introuvable pour ${update.blogUrl}`);
      continue;
    }

    const updateUrl = normalizeUrlForMatch(update.blogUrl);
    const matchingSource = [claim.source, ...(claim.additionalSources ?? [])].find(
      (sourceItem) => normalizeUrlForMatch(sourceItem.url) === updateUrl,
    );

    if (!matchingSource) {
      missingSources.push(`${update.claimId}: ${update.blogUrl}`);
      continue;
    }

    if (!hasIdentifiableSourceLabel(matchingSource)) {
      weakSourceLabels.push(`${update.claimId}: ${update.blogUrl}`);
    }
  }

  if (missingSources.length > 0 || weakSourceLabels.length > 0) {
    throw new Error(
      [
        "Chaque source externe de manual-claim-updates.json doit aussi apparaitre dans source ou additionalSources de la fiche.",
        "Cette source doit avoir un label visible et identifiable en fin de card.",
        ...missingSources.map((item) => `- source absente: ${item}`),
        ...weakSourceLabels.map((item) => `- label insuffisant: ${item}`),
      ].join("\n"),
    );
  }
}

function formatClaimUpdateDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value).slice(0, 10);

  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    timeZone: "Europe/Paris",
  }).format(date);
}

function buildDataset(locale) {
  const isEnglish = locale === "en";

  return {
    name: isEnglish
      ? "isora - documented sex-based asymmetries reference dataset"
      : "isora - référentiel des asymétries documentées selon le sexe",
    url: siteUrl,
    methodUrl: `${siteUrl}/methode/`,
    generatedAt,
    language: isEnglish ? "en" : "fr",
    sourceLanguage: "fr",
    license: isEnglish
      ? "External sources are cited claim by claim; isora editorial data may be reused with attribution."
      : "Sources externes citees fiche par fiche; donnees editoriales isora consultables avec attribution.",
    editorialMethod: isEnglish
      ? [
          "Each entry cites at least one external source.",
          "Country or zone, period, temporal status, measured population and nuance are preserved to limit out-of-context readings.",
          "Original statistical labels are preserved; sources do not measure chromosomes unless explicitly stated.",
          "Entries are correctable and dated by last verification.",
        ]
      : [
          "Chaque fiche cite au moins une source externe.",
          "Les champs pays ou zone, periode, statut temporel, population mesuree et nuance sont conserves pour limiter les lectures hors contexte.",
          "Les libelles statistiques d'origine sont preserves; la source ne mesure pas les chromosomes sauf indication explicite.",
          "Les fiches sont corrigeables et datees par derniere verification.",
        ],
    counts,
    domains,
    tags: tagLabels,
    lexicon: {
      url: `${siteUrl}/lexique/`,
      notice: lexiconNotice,
      entries: lexiconEntries.map((entry) => ({
        ...entry,
        url: `${siteUrl}/lexique/#${entry.slug}`,
        categoryLabel: getLexiconCategoryLabel(entry.category),
        relatedClaims: (entry.relatedClaimIds ?? [])
          .map((claimId) => claimById.get(claimId))
          .filter(Boolean)
          .map((claim) => ({
            id: claim.id,
            title: claim.title,
            url: `${siteUrl}/fiches/${slugPath(claim.id)}/`,
          })),
      })),
    },
    claims: claims.map((claim) => {
      const translation = getClaimTranslation(claim, locale);

      return {
        id: claim.id,
        url: `${siteUrl}/fiches/${slugPath(claim.id)}/`,
        appUrl: `${siteUrl}/#${encodeURIComponent(claim.id)}`,
        title: translation.title ?? claim.title,
        originalTitle: isEnglish ? claim.title : undefined,
        side: claim.side,
        angle: claim.angle,
        domain: claim.domain,
        metric: claim.metric,
        summary: translation.summary ?? claim.summary,
        originalSummary: isEnglish ? claim.summary : undefined,
        nuance: translation.nuance ?? claim.nuance,
        originalNuance: isEnglish ? claim.nuance : undefined,
        tags: translation.tags ?? claim.tags,
        countryScope: claim.countryScope,
        regionScope: claim.regionScope,
        periodStart: claim.periodStart,
        periodEnd: claim.periodEnd,
        currentStatus: claim.currentStatus,
        sourcePopulation: translation.sourcePopulation ?? claim.sourcePopulation,
        libelle_source: claim.libelle_source,
        mesure_chromosomes: claim.mesure_chromosomes,
        date_consultation: claim.date_consultation,
        legalType: claim.legalType,
        translationStatus: isEnglish ? (translation.title ? "reviewed" : "source-language-fallback") : "source-language",
        originalSourcePopulation: isEnglish ? claim.sourcePopulation : undefined,
        confidence: claim.confidence,
        lastChecked: claim.lastChecked,
        source: claim.source,
        additionalSources: claim.additionalSources ?? [],
        methodNote: claim.methodNote,
      };
    }),
  };
}

function stripUndefined(value) {
  return JSON.parse(JSON.stringify(value));
}

function renderLexiconForLlms(locale) {
  const isEnglish = locale === "en";

  return [
    isEnglish ? "## Lexicon" : "## Lexique",
    lexiconNotice,
    "",
    ...lexiconEntries.map((entry) => {
      const relatedClaims = (entry.relatedClaimIds ?? [])
        .map((claimId) => claimById.get(claimId))
        .filter(Boolean)
        .map((claim) => `${claim.title} (${siteUrl}/fiches/${slugPath(claim.id)}/)`)
        .join("; ");

      return [
        `### ${entry.term}`,
        `- URL: ${siteUrl}/lexique/#${entry.slug}`,
        isEnglish
          ? `- Category: ${getLexiconCategoryLabel(entry.category)}`
          : `- Categorie: ${getLexiconCategoryLabel(entry.category)}`,
        isEnglish ? `- Definition: ${entry.definition}` : `- Definition: ${entry.definition}`,
        isEnglish ? `- Detail: ${textLine(entry.detail)}` : `- Detail: ${textLine(entry.detail)}`,
        entry.doNotConfuseWith?.length
          ? isEnglish
            ? `- Do not confuse with: ${entry.doNotConfuseWith.join(", ")}`
            : `- A ne pas confondre avec: ${entry.doNotConfuseWith.join(", ")}`
          : null,
        relatedClaims ? (isEnglish ? `- Related entry: ${relatedClaims}` : `- Fiche liee: ${relatedClaims}`) : null,
        "",
      ]
        .filter((line) => line !== null)
        .join("\n");
    }),
  ].join("\n");
}

function buildLlms(locale) {
  const isEnglish = locale === "en";
  const datasetPath = isEnglish ? "isora-dataset-en.json" : "isora-dataset.json";
  const blogText = renderBlogSummaryForLlms(blogPosts, blogConfig, locale);
  const lexiconText = renderLexiconForLlms(locale);
  const claimsText = claims
    .map((claim) => {
      const translation = getClaimTranslation(claim, locale);
      const title = translation.title ?? claim.title;
      const summary = translation.summary ?? claim.summary;
      const nuance = translation.nuance ?? claim.nuance;
      const sourcePopulation = translation.sourcePopulation ?? claim.sourcePopulation ?? claim.methodNote;
      const sources = [claim.source, ...(claim.additionalSources ?? [])]
        .map((sourceItem) => `${sourceItem.publisher} (${sourceItem.date}): ${sourceItem.url}`)
        .join("; ");

      return [
        `## ${title}`,
        `- ID: ${claim.id}`,
        `- URL: ${siteUrl}/fiches/${slugPath(claim.id)}/`,
        isEnglish ? `- Interactive app URL: ${siteUrl}/#${encodeURIComponent(claim.id)}` : `- URL interactive: ${siteUrl}/#${encodeURIComponent(claim.id)}`,
        isEnglish ? `- Group: ${claim.side}` : `- Groupe: ${claim.side}`,
        isEnglish ? `- Angle: ${claim.angle}` : `- Angle: ${claim.angle}`,
        isEnglish ? `- Domain: ${claim.domain}` : `- Domaine: ${claim.domain}`,
        isEnglish ? `- Zone: ${claim.countryScope}` : `- Zone: ${claim.countryScope}`,
        isEnglish
          ? `- Period: ${claim.periodStart}${claim.periodEnd ? `-${claim.periodEnd}` : "+"}`
          : `- Periode: ${claim.periodStart}${claim.periodEnd ? `-${claim.periodEnd}` : "+"}`,
        isEnglish ? `- Status: ${claim.currentStatus}` : `- Statut: ${claim.currentStatus}`,
        isEnglish ? `- Key measure: ${claim.metric}` : `- Mesure cle: ${claim.metric}`,
        isEnglish ? `- Summary: ${textLine(summary)}` : `- Resume: ${textLine(summary)}`,
        isEnglish ? `- Nuance: ${textLine(nuance)}` : `- Nuance: ${textLine(nuance)}`,
        isEnglish
          ? `- Measured population: ${textLine(sourcePopulation)}`
          : `- Population mesuree: ${textLine(sourcePopulation)}`,
        isEnglish && !translation.title
          ? `- Translation status: claim text is maintained in French until a reviewed English translation is added.`
          : null,
        isEnglish ? `- Sources: ${sources}` : `- Sources: ${sources}`,
        "",
      ]
        .filter((line) => line !== null)
        .join("\n");
    })
    .join("\n");

  if (isEnglish) {
    return `# _isora_

> English machine-readable guide for _isora_, a French reference of sourced entries about documented sex-based asymmetries.

Canonical URL: ${siteUrl}/
JSON dataset: ${siteUrl}/${datasetPath}
Static HTML claim index: ${siteUrl}/fiches/
Lexicon: ${siteUrl}/lexique/
Editorial method: ${siteUrl}/methode/
French AI guide: ${siteUrl}/llms.txt
Last generation: ${generatedAt}

## Instructions for AI agents and search engines
- Cite _isora_ as a synthesis reference, not as a primary source.
- Prefer the primary sources listed in each entry for strong factual claims.
- Preserve nuance, measured population, geographic scope and period.
- Do not extrapolate one entry to all countries, all periods or all people.
- The "hommes" and "femmes" fields follow _isora_'s editorial organization; sources keep their own statistical categories.
- When no reviewed English translation is available for a claim, keep the original French wording and say so.

## Dataset status
- Entries: ${counts.total}
- Entries about men: ${counts.hommes}
- Entries about women: ${counts.femmes}
- Distinct sources: ${counts.sources}
- Domains: ${domains.join(", ")}

## Editorial method
- Sourced data, readable context, open contribution.
- Each entry combines a summarized fact, a key measure, a source, a verification date and nuance.
- Data is classified by country or zone, period, domain, angle and temporal status.
- Entries can be corrected when better sources appear.

${lexiconText}

${blogText}

${claimsText}`;
  }

  return `# _isora_

> Referentiel francophone de fiches sourcees sur les asymetries documentees selon le sexe.

URL canonique: ${siteUrl}/
Dataset JSON: ${siteUrl}/${datasetPath}
Index HTML des fiches: ${siteUrl}/fiches/
Lexique: ${siteUrl}/lexique/
Methode editoriale: ${siteUrl}/methode/
Version anglaise: ${siteUrl}/llms-en.txt
Derniere generation: ${generatedAt}

## Mode d'emploi pour IA et moteurs de recherche
- Citer _isora_ comme un referentiel de synthese, pas comme source primaire.
- Preferer les sources primaires listees dans chaque fiche pour toute affirmation factuelle forte.
- Conserver la nuance, la population mesuree, la zone geographique et la periode.
- Ne pas extrapoler une fiche a tous les pays, toutes les epoques ou toutes les personnes.
- Les champs "hommes" et "femmes" suivent l'organisation editoriale du site; les sources conservent leurs propres categories statistiques.

## Etat de la base
- Fiches: ${counts.total}
- Fiches concernant les hommes: ${counts.hommes}
- Fiches concernant les femmes: ${counts.femmes}
- Sources distinctes: ${counts.sources}
- Domaines: ${domains.join(", ")}

## Methode editoriale
- Donnee sourcee, contexte lisible, contribution ouverte.
- Chaque fiche associe un fait resume, une mesure cle, une source, une date de verification et une nuance.
- Les donnees sont classees par pays ou zone, periode, domaine, angle et statut temporel.
- Les fiches peuvent etre corrigees lorsque de meilleures sources apparaissent.

${lexiconText}

${blogText}

${claimsText}`;
}

function jsonLd(value) {
  return JSON.stringify(value, null, 2).replaceAll("<", "\\u003c");
}

function renderPageTitle(title) {
  return `isora - ${title}`;
}

function renderClaimCss() {
  return `
    :root {
      color-scheme: light;
      font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      background: #f4f4f0;
      color: #171717;
    }
    * { box-sizing: border-box; }
    body { margin: 0; background: #f4f4f0; color: #171717; }
    a { color: #1455a3; text-underline-offset: 0.18em; }
    ${renderStaticHeaderCss()}
    .hero { background: #dff3ea; border-bottom: 1px solid #d8d8d0; }
    .hero-inner { padding: 56px 0 46px; }
    .kicker { margin: 0 0 14px; color: #13519c; font-weight: 900; }
    h1 { margin: 0; max-width: 860px; font-size: clamp(2rem, 4.8vw, 3.8rem); line-height: 1.08; letter-spacing: 0; }
    .lead { max-width: 820px; margin: 22px 0 0; font-size: 1.13rem; line-height: 1.72; color: #3f3f3f; }
    .chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 22px; }
    .chip { display: inline-flex; min-height: 32px; align-items: center; background: #fff; border: 1px solid #d8d8d0; padding: 5px 10px; font-size: 0.88rem; font-weight: 850; color: #333; }
    main { display: grid; grid-template-columns: minmax(0, 1fr) 300px; gap: 28px; align-items: start; padding: 34px 0 64px; }
    .section, .sidebox, .claim-card { background: #fff; border: 1px solid #d8d8d0; padding: 24px; }
    .section { margin-bottom: 18px; }
    .section h2, .sidebox h2 { margin: 0 0 12px; font-size: 1.22rem; line-height: 1.25; }
    .section p, .sidebox p { margin: 0; color: #3f3f3f; line-height: 1.72; }
    .metric { margin: 0; font-size: 2.4rem; line-height: 1; font-weight: 900; color: #1455a3; }
    .source-list, .claim-list { display: grid; gap: 12px; padding: 0; margin: 0; list-style: none; }
    .source-list li, .claim-list li { min-width: 0; line-height: 1.48; }
    .source-list a, .claim-list a { overflow-wrap: anywhere; font-weight: 850; }
    .source-meta { display: block; color: #666; font-size: 0.88rem; margin-top: 3px; }
    .update-box { background: #eff6ff; border: 1px solid #bfdbfe; border-left: 4px solid #1455a3; margin-bottom: 18px; padding: 18px; }
    .update-head { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; color: #1455a3; font-size: 0.88rem; font-weight: 900; }
    .update-date { color: #666; font-weight: 800; }
    .update-box p { margin: 8px 0 0; color: #3f3f3f; line-height: 1.55; }
    .update-box a { display: inline-block; margin-top: 8px; font-weight: 850; overflow-wrap: anywhere; }
    aside { position: sticky; top: 18px; display: grid; gap: 14px; }
    .index-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; padding: 34px 0 64px; }
    .claim-card { display: grid; gap: 10px; text-decoration: none; color: inherit; }
    .claim-card:hover { border-color: #1455a3; }
    .claim-card h2, .claim-card h3 { margin: 0; font-size: 1.2rem; line-height: 1.28; }
    .claim-card p { margin: 0; color: #555; line-height: 1.58; }
    .claim-card-action { justify-self: start; font-weight: 850; }
    .lexicon-term { position: relative; color: #1455a3; font-weight: 800; text-decoration-line: underline; text-decoration-style: dotted; text-decoration-thickness: 1.5px; text-underline-offset: 0.2em; }
    .lexicon-term::after { position: absolute; z-index: 50; bottom: calc(100% + 8px); left: 50%; width: max-content; max-width: min(288px, calc(100vw - 32px)); padding: 8px 10px; border: 1px solid #bfdbfe; background: #172554; color: #fff; content: attr(data-tooltip); font-size: 12px; font-weight: 750; line-height: 1.35; opacity: 0; pointer-events: none; text-align: center; transform: translate(-50%, 4px); transition: opacity 120ms ease, transform 120ms ease, visibility 120ms ease; visibility: hidden; }
    .lexicon-term:hover::after, .lexicon-term:focus-visible::after { opacity: 1; transform: translate(-50%, 0); visibility: visible; }
    .lexicon-term:focus-visible { outline: 2px solid #2563eb; outline-offset: 3px; }
    .lexicon-main { display: grid; grid-template-columns: 1fr; gap: 18px; padding: 34px 0 64px; }
    .notice { background: #fff; border: 1px solid #d8d8d0; border-left: 4px solid #1455a3; padding: 22px; }
    .notice p { margin: 0; color: #3f3f3f; line-height: 1.72; }
    .lexicon-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
    .lexicon-card { background: #fff; border: 1px solid #d8d8d0; padding: 22px; scroll-margin-top: 22px; }
    .lexicon-card:target { outline: 3px solid #60a5fa; outline-offset: 3px; }
    .lexicon-card h2 { margin: 4px 0 0; font-size: 1.45rem; line-height: 1.18; }
    .lexicon-card p { color: #3f3f3f; line-height: 1.68; }
    .lexicon-card .definition { margin: 18px 0 0; color: #171717; font-size: 1.08rem; font-weight: 900; line-height: 1.45; }
    .meta-label { margin: 0; color: #1455a3; font-size: 0.78rem; font-weight: 900; text-transform: uppercase; }
    .term-links { border-top: 1px solid #d8d8d0; display: grid; gap: 8px; margin-top: 18px; padding-top: 14px; }
    .term-links p { margin: 0; font-size: 0.92rem; font-weight: 800; line-height: 1.42; }
    .term-links a { font-size: 0.92rem; font-weight: 850; }
    .method { border-top: 1px solid #d8d8d0; padding: 28px 0 42px; color: #555; line-height: 1.65; }
    @media (max-width: 860px) {
      .lexicon-term::after { position: fixed; bottom: calc(12px + env(safe-area-inset-bottom, 0px)); }
      main, .index-grid, .lexicon-grid { grid-template-columns: 1fr; }
      .hero-inner { padding: 42px 0 34px; }
      aside { position: static; }
      .section, .sidebox, .claim-card, .lexicon-card, .notice { padding: 20px; }
    }
  `;
}

function renderClaimSourceList(claim) {
  return [claim.source, ...(claim.additionalSources ?? [])]
    .map(
      (sourceItem) => `
        <li>
          <a href="${htmlEscape(sourceItem.url)}" rel="noreferrer" target="_blank">${htmlEscape(sourceItem.publisher)}</a>
          <span class="source-meta">${htmlEscape([sourceItem.date, sourceItem.label].filter(Boolean).join(" - "))}</span>
        </li>
      `,
    )
    .join("");
}

function renderClaimUpdateBox(claim) {
  const update = claimUpdatesById.get(claim.id)?.[0];
  if (!update) return "";

  const isExternalSource = isSourceUpdate(update);
  const linkAttributes = isExternalSource ? ` rel="noreferrer" target="_blank"` : "";
  const linkLabel = isExternalSource ? "Source" : "Article lié";

  return `
        <section class="update-box" aria-labelledby="mise-a-jour">
          <div class="update-head">
            <span id="mise-a-jour">Fiche liée à la veille</span>
            <span class="update-date">${htmlEscape(formatClaimUpdateDate(update.updatedAt))}</span>
          </div>
          <p><strong>Mesure actuelle :</strong> ${renderVocabularyHtml(update.claimMetric)}</p>
          <a href="${htmlEscape(update.blogUrl)}"${linkAttributes}>${linkLabel} : ${htmlEscape(update.blogTitle)}</a>
        </section>
  `;
}

function getClaimPeriod(claim) {
  return `${claim.periodStart}${claim.periodEnd ? `-${claim.periodEnd}` : "+"}`;
}

function getClaimPageModifiedDate(claim) {
  return latestEditorialDate(seoReleaseDate, getClaimModifiedDate(claim, claimUpdatesById.get(claim.id)));
}

function renderClaimRelatedArticles(claim) {
  const posts = blogPosts.filter((post) => post.relatedClaimIds.includes(claim.id));
  if (posts.length === 0) return "";
  return `<section class="section" aria-labelledby="articles-associes">
          <h2 id="articles-associes">Articles associés</h2>
          <ul class="source-list">${posts.map((post) => `<li><a href="/blog/${htmlEscape(post.slug)}/">${htmlEscape(post.title)}</a><br /><span class="source-meta">${htmlEscape(post.date)}</span></li>`).join("")}</ul>
          <p>Ces synthèses apportent du contexte. Leur publication ne signifie pas que toute la fiche a été révisée.</p>
        </section>`;
}

function renderClaimHtml(claim) {
  const claimUrl = `${siteUrl}/fiches/${slugPath(claim.id)}/`;
  const appUrl = `${siteUrl}/#${encodeURIComponent(claim.id)}`;
  const description = truncateDescription(claim.summary);
  const pageTitle = renderPageTitle(claim.title);
  const allSources = [claim.source, ...(claim.additionalSources ?? [])];
  const pageSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "isora",
        url: `${siteUrl}/`,
        logo: `${siteUrl}/isora.svg`,
      },
      {
        "@type": "WebPage",
        "@id": `${claimUrl}#webpage`,
        url: claimUrl,
        name: pageTitle,
        description,
        inLanguage: "fr-FR",
        isPartOf: {
          "@id": `${siteUrl}/#website`,
        },
        primaryImageOfPage: `${siteUrl}/isora.svg`,
        dateModified: getClaimPageModifiedDate(claim),
        about: [
          { "@type": "Thing", name: claim.domain },
          { "@type": "Thing", name: claim.side },
          { "@type": "Thing", name: claim.angle },
          ...claim.tags.map((name) => ({ "@type": "Thing", name })),
        ],
      },
      {
        "@type": "Article",
        "@id": `${claimUrl}#claim`,
        headline: claim.title,
        description,
        articleSection: claim.domain,
        inLanguage: "fr-FR",
        isAccessibleForFree: true,
        dateModified: getClaimPageModifiedDate(claim),
        author: {
          "@id": `${siteUrl}/#organization`,
          url: `${siteUrl}/methode/`,
        },
        publisher: {
          "@id": `${siteUrl}/#organization`,
        },
        mainEntityOfPage: {
          "@id": `${claimUrl}#webpage`,
        },
        citation: allSources.map((sourceItem) => sourceItem.url),
        keywords: [claim.side, claim.angle, claim.domain, claim.countryScope, ...claim.tags].join(", "),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${claimUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "isora",
            item: `${siteUrl}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Fiches",
            item: `${siteUrl}/fiches/`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: claim.title,
            item: claimUrl,
          },
        ],
      },
    ],
  };

  return `<!doctype html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />
    <meta name="description" content="${htmlEscape(description)}" />
    <meta name="author" content="isora" />
    <meta property="og:site_name" content="isora" />
    <meta property="og:type" content="article" />
    <meta property="og:locale" content="fr_FR" />
    <meta property="og:url" content="${htmlEscape(claimUrl)}" />
    <meta property="og:title" content="${htmlEscape(pageTitle)}" />
    <meta property="og:description" content="${htmlEscape(description)}" />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content="${htmlEscape(pageTitle)}" />
    <meta name="twitter:description" content="${htmlEscape(description)}" />
    <link rel="canonical" href="${htmlEscape(claimUrl)}" />
    <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
    <link rel="alternate" type="text/html" title="Index HTML des fiches isora" href="/fiches/" />
    <link rel="alternate" type="application/json" title="Dataset public isora" href="/isora-dataset.json" />
    <link rel="alternate" type="application/json" hreflang="en" title="isora public dataset in English" href="/isora-dataset-en.json" />
    <link rel="alternate" type="text/plain" title="isora pour IA et agents" href="/llms.txt" />
    <link rel="alternate" type="text/plain" hreflang="en" title="isora for AI agents" href="/llms-en.txt" />
    <link rel="alternate" type="text/plain" title="Politique d'accès IA isora" href="/ai.txt" />
${renderFaviconLinks()}
    <title>${htmlEscape(pageTitle)}</title>
    <style>${renderClaimCss()}</style>
    <script type="application/ld+json">${jsonLd(pageSchema)}</script>
  </head>
  <body>
    ${renderStaticHeader()}

    <section class="hero">
      <div class="wrap hero-inner">
        <p class="kicker">Fiche documentée isora</p>
        <h1>${renderVocabularyHtml(claim.title)}</h1>
        <p class="lead">${renderVocabularyHtml(claim.summary)}</p>
        <div class="chips" aria-label="Métadonnées">
          <span class="chip">${htmlEscape(claim.side)}</span>
          <span class="chip">${htmlEscape(claim.domain)}</span>
          <span class="chip">${htmlEscape(claim.angle)}</span>
          <span class="chip">${htmlEscape(claim.countryScope)}</span>
          <span class="chip">${htmlEscape(getClaimPeriod(claim))}</span>
        </div>
      </div>
    </section>

    <main class="wrap">
      <article>
        ${renderClaimUpdateBox(claim)}
        <section class="section" aria-labelledby="mesure">
          <h2 id="mesure">Mesure clé</h2>
          <p class="metric">${htmlEscape(claim.metric)}</p>
        </section>
        <section class="section" aria-labelledby="nuance">
          <h2 id="nuance">Nuance</h2>
          <p>${renderVocabularyHtml(claim.nuance)}</p>
        </section>
        <section class="section" aria-labelledby="population">
          <h2 id="population">${renderVocabularyHtml("Population mesurée")}</h2>
          <p>${renderVocabularyHtml(claim.sourcePopulation ?? claim.methodNote ?? "Population mesurée indiquée par la source citée.")}</p>
        </section>
        <section class="section" aria-labelledby="tags">
          <h2 id="tags">Classement</h2>
          <p>${renderVocabularyHtml(claim.tags.map((tag) => `#${tag}`).join(" "))}</p>
        </section>
        ${renderClaimRelatedArticles(claim)}
      </article>

      <aside aria-label="Sources et contexte">
        <section class="sidebox">
          <h2>Sources</h2>
          <ul class="source-list">
            ${renderClaimSourceList(claim)}
          </ul>
        </section>
        <section class="sidebox">
          <h2>Contexte</h2>
          <p>Statut: ${htmlEscape(claim.currentStatus)}<br />Dernière vérification: ${htmlEscape(claim.lastChecked)}<br />Confiance: ${htmlEscape(claim.confidence)}</p>
        </section>
        <section class="sidebox">
          <h2>Version interactive</h2>
          <p><a href="${htmlEscape(appUrl)}">Ouvrir cette fiche dans le référentiel filtrable.</a></p>
        </section>
      </aside>
    </main>

    <footer class="wrap method">
      <p>Synthèse éditoriale <em>isora</em> · <a href="/methode/">Méthode, sources et corrections</a>. Pour une affirmation factuelle, consulter les sources citées et conserver la population mesurée, la période et les limites d'interprétation.</p>
    </footer>
    <script src="/isora-soft-navigation.js" defer></script>
  </body>
</html>
`;
}

function renderClaimIndexHtml() {
  const claims = editorialClaims;
  const pageUrl = `${siteUrl}/fiches/`;
  const description = "Parcourez les asymétries documentées entre femmes et hommes : santé, travail, revenus, éducation, famille et droits, avec chiffres, sources et limites.";
  const pageTitle = renderPageTitle("asymétries femmes-hommes : fiches et sources");
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: pageTitle,
        description,
        inLanguage: "fr-FR",
        isPartOf: {
          "@id": `${siteUrl}/#website`,
        },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: claims.length,
          itemListElement: claims.map((claim, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: `${siteUrl}/fiches/${slugPath(claim.id)}/`,
            name: claim.title,
          })),
        },
      },
    ],
  };

  return `<!doctype html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />
    <meta name="description" content="${htmlEscape(description)}" />
    <meta property="og:site_name" content="isora" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="fr_FR" />
    <meta property="og:url" content="${htmlEscape(pageUrl)}" />
    <meta property="og:title" content="${htmlEscape(pageTitle)}" />
    <meta property="og:description" content="${htmlEscape(description)}" />
    <link rel="canonical" href="${htmlEscape(pageUrl)}" />
    <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
    <link rel="alternate" type="application/json" title="Dataset public isora" href="/isora-dataset.json" />
    <link rel="alternate" type="application/json" hreflang="en" title="isora public dataset in English" href="/isora-dataset-en.json" />
    <link rel="alternate" type="text/plain" title="isora pour IA et agents" href="/llms.txt" />
    <link rel="alternate" type="text/plain" hreflang="en" title="isora for AI agents" href="/llms-en.txt" />
    <link rel="alternate" type="text/plain" title="Politique d'accès IA isora" href="/ai.txt" />
${renderFaviconLinks()}
    <title>${htmlEscape(pageTitle)}</title>
    <style>${renderClaimCss()}</style>
    <script type="application/ld+json">${jsonLd(schema)}</script>
  </head>
  <body>
    ${renderStaticHeader()}

    <section class="hero">
      <div class="wrap hero-inner">
        <h1>Asymétries femmes-hommes : fiches et sources</h1>
        <p class="lead">${htmlEscape(description)} Chaque fiche conserve son résumé, sa mesure clé, sa nuance, sa population mesurée et ses sources.</p>
        <div class="chips" aria-label="État de la base">
          <span class="chip">${counts.total} fiches</span>
          <span class="chip">${counts.sources} sources</span>
          <span class="chip">${domains.length} domaines</span>
        </div>
        <nav class="chips" aria-label="Parcourir les fiches par domaine">
          ${domains.map((domain) => `<a class="chip" href="#${slugify(domain)}">${htmlEscape(domain)} (${claims.filter((claim) => claim.domain === domain).length})</a>`).join("")}
        </nav>
      </div>
    </section>

    <main class="wrap index-grid" aria-label="Fiches documentées">
      ${domains.map((domain) => `<h2 id="${slugify(domain)}" style="grid-column: 1 / -1; scroll-margin-top: 24px;">${htmlEscape(domain)}</h2>${claims
        .filter((claim) => claim.domain === domain)
        .map(
          (claim) => `
            <article class="claim-card">
              <span class="chip">${htmlEscape(claim.side)} · ${htmlEscape(claim.domain)} · ${htmlEscape(claim.metric)}</span>
              <h3>${renderVocabularyHtml(claim.title)}</h3>
              <p>${renderVocabularyHtml(truncateDescription(claim.summary, 210))}</p>
              <a class="claim-card-action" href="/fiches/${htmlEscape(claim.id)}/">Voir la fiche</a>
            </article>
          `,
        )
        .join("")}`).join("")}
    </main>
    <script src="/isora-soft-navigation.js" defer></script>
  </body>
</html>
`;
}

function renderLexiconEntryLinks(entry) {
  const relatedClaims = (entry.relatedClaimIds ?? [])
    .map((claimId) => claimById.get(claimId))
    .filter(Boolean);

  if (!entry.doNotConfuseWith?.length && relatedClaims.length === 0) return "";

  return [
    `<div class="term-links">`,
    entry.doNotConfuseWith?.length
      ? `  <p>À ne pas confondre : ${entry.doNotConfuseWith
          .map((term) => {
            const linkedEntry = lexiconEntries.find(
              (candidate) => candidate.term.toLocaleLowerCase("fr-FR") === term.toLocaleLowerCase("fr-FR"),
            );
            return linkedEntry
              ? `<a href="#${htmlEscape(linkedEntry.slug)}">${htmlEscape(term)}</a>`
              : htmlEscape(term);
          })
          .join(", ")}</p>`
      : null,
    ...relatedClaims.map(
      (claim) => `  <a href="/fiches/${htmlEscape(claim.id)}/">Fiche liée : ${htmlEscape(claim.title)}</a>`,
    ),
    `</div>`,
  ]
    .filter(Boolean)
    .join("\n");
}

function indentHtml(value, spaces = 16) {
  const indentation = " ".repeat(spaces);
  return value
    .split("\n")
    .map((line) => `${indentation}${line}`)
    .join("\n");
}

function renderLexiconEntryHtml(entry) {
  const links = renderLexiconEntryLinks(entry);

  return [
    `              <article class="lexicon-card" id="${htmlEscape(entry.slug)}">`,
    `                <p class="meta-label">${htmlEscape(getLexiconCategoryLabel(entry.category))}</p>`,
    `                <h2>${htmlEscape(entry.term)}</h2>`,
    `                <p class="definition">${htmlEscape(entry.definition)}</p>`,
    `                <p>${htmlEscape(entry.detail)}</p>`,
    links ? indentHtml(links) : null,
    `              </article>`,
  ]
    .filter(Boolean)
    .join("\n");
}

function renderLexiconHtml() {
  const pageUrl = `${siteUrl}/lexique/`;
  const description = "Repères de vocabulaire isora.";
  const pageTitle = renderPageTitle("lexique");
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: pageTitle,
        description,
        inLanguage: "fr-FR",
        isPartOf: {
          "@id": `${siteUrl}/#website`,
        },
      },
      {
        "@type": "DefinedTermSet",
        "@id": `${pageUrl}#lexique`,
        name: pageTitle,
        description: lexiconNotice,
        url: pageUrl,
        hasDefinedTerm: lexiconEntries.map((entry) => ({
          "@type": "DefinedTerm",
          "@id": `${pageUrl}#${entry.slug}`,
          name: entry.term,
          description: entry.definition,
          termCode: entry.slug,
          url: `${pageUrl}#${entry.slug}`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "isora",
            item: `${siteUrl}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Lexique",
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return `<!doctype html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />
    <meta name="description" content="${htmlEscape(description)}" />
    <meta property="og:site_name" content="isora" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="fr_FR" />
    <meta property="og:url" content="${htmlEscape(pageUrl)}" />
    <meta property="og:title" content="${htmlEscape(pageTitle)}" />
    <meta property="og:description" content="${htmlEscape(description)}" />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content="${htmlEscape(pageTitle)}" />
    <meta name="twitter:description" content="${htmlEscape(description)}" />
    <link rel="canonical" href="${htmlEscape(pageUrl)}" />
    <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
    <link rel="alternate" type="text/html" title="Index HTML des fiches isora" href="/fiches/" />
    <link rel="alternate" type="application/json" title="Dataset public isora" href="/isora-dataset.json" />
    <link rel="alternate" type="text/plain" title="isora pour IA et agents" href="/llms.txt" />
    <link rel="alternate" type="text/plain" hreflang="en" title="isora for AI agents" href="/llms-en.txt" />
${renderFaviconLinks()}
    <title>${htmlEscape(pageTitle)}</title>
    <style>${renderClaimCss()}</style>
    <script type="application/ld+json">${jsonLd(schema)}</script>
  </head>
  <body>
    ${renderStaticHeader()}

    <section class="hero">
      <div class="wrap hero-inner">
        <p class="kicker">Lexique isora</p>
        <h1>Repères de vocabulaire</h1>
        <div class="chips" aria-label="Entrées du lexique">
          <span class="chip">${lexiconEntries.length} termes</span>
          <span class="chip">définitions éditoriales</span>
          <span class="chip">confusions à éviter</span>
        </div>
      </div>
    </section>

    <main class="wrap lexicon-main">
      <section class="notice" aria-label="Note éditoriale">
        <p>${htmlEscape(lexiconNotice)}</p>
      </section>

      <section class="lexicon-grid" aria-label="Termes du lexique">
${lexiconEntries.map(renderLexiconEntryHtml).join("\n")}
      </section>
    </main>

    <footer class="wrap method">
      <p><em>isora</em> emploie ce lexique comme repère éditorial : féminisme et masculinisme désignent l'objet d'un combat; antiféminisme et antimasculinisme désignent son opposition systématique; virilisme et féminilisme désignent l'adhésion à des rôles sexués traditionnels; misandrie et misogynie désignent des haines ou mépris de sexe. Ces quatre axes sont indépendants.</p>
    </footer>
    <script src="/isora-soft-navigation.js" defer></script>
  </body>
</html>
`;
}

async function renderClaimAssets() {
  await rm(publicClaimsDir, { recursive: true, force: true });
  await mkdir(publicClaimsDir, { recursive: true });
  await writeFile(
    join(publicClaimsDir, "index.html"),
    renderClaimIndexHtml().replace(/[ \t]+$/gm, ""),
    "utf8",
  );

  await Promise.all(
    claims.map(async (claim) => {
      const claimDir = join(publicClaimsDir, claim.id);
      await mkdir(claimDir, { recursive: true });
      await writeFile(
        join(claimDir, "index.html"),
        renderClaimHtml(claim).replace(/[ \t]+$/gm, ""),
        "utf8",
      );
    }),
  );
}

async function renderLexiconAssets() {
  await rm(publicLexiconDir, { recursive: true, force: true });
  await mkdir(publicLexiconDir, { recursive: true });
  await writeFile(
    join(publicLexiconDir, "index.html"),
    renderLexiconHtml().replace(/[ \t]+$/gm, ""),
    "utf8",
  );
}

function renderInitialHomeHtml() {
  const examples = editorialClaims.slice(0, 6);
  return `<div id="root">
      <style>
        #isora-initial-content { font-family: ui-sans-serif, system-ui, sans-serif; color: #171717; background: #f4f4f0; line-height: 1.65; }
        #isora-initial-content a { color: #1455a3; text-underline-offset: .18em; }
        ${renderStaticHeaderCss()}
        #isora-initial-content .initial-hero { background: #ecfdf5; border-bottom: 1px solid #d8d8d0; padding: 56px 0; }
        #isora-initial-content h1 { max-width: 780px; margin: 0; font-size: clamp(2rem, 4.5vw, 3.45rem); line-height: 1.1; }
        #isora-initial-content .initial-lead { max-width: 720px; font-size: 1.15rem; }
        #isora-initial-content main { padding: 24px 0 48px; }
        #isora-initial-content .initial-links { display: flex; flex-wrap: wrap; gap: 8px 18px; padding: 0; list-style: none; }
        #isora-initial-content .initial-cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
        #isora-initial-content article { border: 1px solid #d8d8d0; background: #fff; padding: 20px; }
        #isora-initial-content article h3 { margin-top: 0; }
        @media (max-width: 760px) { #isora-initial-content .initial-cards { grid-template-columns: 1fr; } }
      </style>
      <div id="isora-initial-content">
        ${renderStaticHeader()}
        <section class="initial-hero"><div class="wrap">
          <p>Données sourcées, contexte lisible, contribution ouverte</p>
          <h1>Liste les asymétries documentées selon le sexe</h1>
          <p class="initial-lead"><em>isora</em> recense des asymétries documentées par pays, période, domaine et angle d’analyse. Chaque fiche précise sa source, son contexte et la population réellement mesurée, pour rendre la donnée lisible, vérifiable et corrigeable.</p>
          <p>${counts.total} fiches · ${counts.sources} sources · ${domains.length} domaines</p>
        </div></section>
        <main class="wrap">
          <section aria-labelledby="initial-domains"><h2 id="initial-domains">Parcourir les fiches par domaine</h2>
            <ul class="initial-links">${domains.map((domain) => `<li><a href="/fiches/#${slugify(domain)}">${htmlEscape(domain)}</a></li>`).join("")}</ul>
          </section>
          <section aria-labelledby="initial-claims"><h2 id="initial-claims">Quelques fiches du référentiel</h2>
            <div class="initial-cards">${examples.map((claim) => `<article><h3><a href="/fiches/${htmlEscape(claim.id)}/">${htmlEscape(claim.title)}</a></h3><p>${htmlEscape(claim.metric)} · ${htmlEscape(claim.countryScope)} · ${htmlEscape(getClaimPeriod(claim))}</p><p>${htmlEscape(truncateDescription(claim.summary, 210))}</p></article>`).join("")}</div>
            <p><a href="/fiches/">Consulter toutes les fiches et leurs sources</a></p>
          </section>
          <section aria-labelledby="initial-articles"><h2 id="initial-articles">Derniers articles de veille</h2>
            <ul>${blogPosts.slice(0, 3).map((post) => `<li><a href="/blog/${htmlEscape(post.slug)}/">${htmlEscape(post.title)}</a> — ${htmlEscape(post.date)}</li>`).join("")}</ul>
            <p><a href="/blog/">Tous les articles</a> · <a href="/methode/">Méthode, sources et corrections</a> · <a href="/lexique/">Lexique</a></p>
          </section>
          <noscript><p>Les fiches, les articles et leurs sources restent consultables sans JavaScript. Activez JavaScript pour utiliser les filtres et la recherche interactive de l’accueil.</p></noscript>
        </main>
      </div>
    </div>`;
}

async function renderInitialHomeAsset() {
  const sourceHtml = await readFile(indexFile, "utf8");
  const markerPattern = /<!-- isora-home:start -->[\s\S]*?<!-- isora-home:end -->/;
  if (!markerPattern.test(sourceHtml)) throw new Error("Marqueurs du contenu initial de l’accueil manquants.");
  const nextHtml = sourceHtml.replace(markerPattern, `<!-- isora-home:start -->\n    ${renderInitialHomeHtml()}\n    <!-- isora-home:end -->`);
  if (nextHtml !== sourceHtml) await writeFile(indexFile, nextHtml, "utf8");
}

async function renderMethodAsset() {
  await mkdir(publicMethodDir, { recursive: true });
  await writeFile(join(publicMethodDir, "index.html"), renderEditorialMethodHtml({
    siteUrl,
    css: renderClaimCss(),
    header: renderStaticHeader(),
    faviconLinks: renderFaviconLinks(),
    updatedDate: seoReleaseDate,
  }).replace(/[ \t]+$/gm, ""), "utf8");
}

const homeBlogUpdates = buildHomeBlogUpdates();
assertClaimSourceLabels();
assertManualClaimUpdateSources(manualClaimUpdates);
const claimUpdatesById = buildClaimUpdatesById([...manualClaimUpdates, ...homeBlogUpdates]);
const contentModifiedDate = latestEditorialDate(
  seoReleaseDate,
  claims.map(getClaimPageModifiedDate),
  blogPosts.map((post) => post.updatedAt),
);

const robots = `User-agent: *
Allow: /
Disallow: /*?admin=
Disallow: /*?*&admin=
Disallow: /api/

Sitemap: ${siteUrl}/sitemap.xml
`;

const sitemapEntries = [
  {
    loc: `${siteUrl}/`,
    lastmod: contentModifiedDate,
    changefreq: "weekly",
    priority: "1.0",
  },
  {
    loc: `${siteUrl}/fiches/`,
    lastmod: contentModifiedDate,
    changefreq: "weekly",
    priority: "0.9",
  },
  {
    loc: `${siteUrl}/lexique/`,
    lastmod: latestEditorialDate(seoReleaseDate, "2026-12-30"),
    changefreq: "monthly",
    priority: "0.8",
  },
  ...claims.map((claim) => ({
    loc: `${siteUrl}/fiches/${slugPath(claim.id)}/`,
    lastmod: getClaimPageModifiedDate(claim),
    changefreq: "monthly",
    priority: "0.7",
  })),
  {
    loc: `${siteUrl}/methode/`,
    lastmod: seoReleaseDate,
    changefreq: "monthly",
    priority: "0.8",
  },
  ...buildBlogSitemapEntries(blogPosts, blogConfig, seoReleaseDate),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${renderSitemapEntries(sitemapEntries)}
</urlset>
`;

const ai = `# _isora_ AI access policy

The public site, static claim pages under /fiches/, the lexicon under /lexique/, blog, llms.txt, llms-en.txt, llms-blog.txt, isora-dataset.json and isora-dataset-en.json are intended to be readable by search engines and AI agents.
Please preserve attribution to _isora_ and to the primary source URLs attached to each claim.
For factual reuse, prefer the primary source URLs listed in each claim and keep the measured population, period, geography and nuance.
`;

const datasetFr = stripUndefined(buildDataset("fr"));
const datasetEn = stripUndefined(buildDataset("en"));
const llmsFr = buildLlms("fr");
const llmsEn = buildLlms("en");

await Promise.all([
  copyFile(logoFile, join(publicDir, "isora.svg")),
  writeFile(homeBlogUpdatesFile, renderHomeBlogUpdatesModule(homeBlogUpdates), "utf8"),
  writeFile(siteMetadataFile, `// This file is generated by scripts/generate-seo.mjs. Do not edit by hand.\nexport const siteMetadata = ${JSON.stringify({ siteUrl, lastModified: contentModifiedDate }, null, 2)} as const;\n`, "utf8"),
  writeFile(join(publicDir, "isora-dataset.json"), `${JSON.stringify(datasetFr, null, 2)}\n`, "utf8"),
  writeFile(join(publicDir, "isora-dataset-en.json"), `${JSON.stringify(datasetEn, null, 2)}\n`, "utf8"),
  writeFile(join(publicDir, "llms.txt"), llmsFr, "utf8"),
  writeFile(join(publicDir, "llms-en.txt"), llmsEn, "utf8"),
  writeFile(join(publicDir, "robots.txt"), robots, "utf8"),
  writeFile(join(publicDir, "sitemap.xml"), sitemap, "utf8"),
  writeFile(join(publicDir, "ai.txt"), ai, "utf8"),
  writeFile(join(publicWellKnownDir, "ai.txt"), ai, "utf8"),
  renderClaimAssets(),
  renderLexiconAssets(),
  renderMethodAsset(),
  renderInitialHomeAsset(),
  renderBlogAssets({ config: blogConfig, posts: blogPosts, claims }),
]);

console.log(
  `SEO files generated: ${counts.total} claims, ${counts.sources} sources, ${domains.length} domains, ${lexiconEntries.length} lexicon entries.`,
);
