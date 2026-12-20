export type Side = "hommes" | "femmes";
export type ClaimAngle = "désavantage_subi" | "violence_exercée" | "perception";

export type Domain =
  | "Travail"
  | "Santé"
  | "Famille"
  | "Justice"
  | "Éducation"
  | "Revenus"
  | "Violences"
  | "Religieux"
  | "Droits"
  | "Conflits"
  | "Numérique"
  | "Autonomie";

export type Confidence = "forte" | "moyenne" | "à vérifier";
export type StatutTemporel =
  | "historique"
  | "actuel"
  | "en hausse"
  | "en baisse"
  | "persistant"
  | "lié à une crise"
  | "partiellement réformé"
  | "variable selon pays"
  | "données insuffisantes";

export type Source = {
  label: string;
  publisher: string;
  url: string;
  date: string;
};

export type ClaimTranslation = {
  title: string;
  summary: string;
  nuance: string;
  sourcePopulation?: string;
  tags?: string[];
};

export type Claim = {
  id: string;
  side: Side;
  angle: ClaimAngle;
  domain: Domain;
  title: string;
  metric: string;
  summary: string;
  tags: string[];
  sourcePopulation?: string;
  source: Source;
  additionalSources?: Source[];
  confidence: Confidence;
  lastChecked: string;
  nuance: string;
  translations?: Partial<Record<"en", ClaimTranslation>>;
  categorie_isora: "Homme (XY)" | "Femme (XX)";
  libelle_source: string;
  mesure_chromosomes: boolean;
  theme: Domain;
  pays_ou_zone: string;
  periode_debut: string;
  periode_fin: string | null;
  statut_temporel: StatutTemporel;
  intensite_contextuelle: string;
  fait_resume: string;
  source_url: string;
  date_consultation: string;
  countryScope: string;
  regionScope: string;
  periodStart: string;
  periodEnd: string | null;
  currentStatus: StatutTemporel;
  legalType: string;
  methodNote: string;
};

type RawClaim = Omit<
  Claim,
  | "angle"
  | "categorie_isora"
  | "libelle_source"
  | "mesure_chromosomes"
  | "theme"
  | "pays_ou_zone"
  | "periode_debut"
  | "periode_fin"
  | "statut_temporel"
  | "intensite_contextuelle"
  | "fait_resume"
  | "source_url"
  | "date_consultation"
  | "countryScope"
  | "regionScope"
  | "periodStart"
  | "periodEnd"
  | "currentStatus"
  | "legalType"
  | "methodNote"
> & {
  angle?: ClaimAngle;
};

const rawClaims: RawClaim[] = [
  {
    "id": "femmes-revenu-premier-enfant-debut-carriere-france",
    "side": "femmes",
    "angle": "désavantage_subi",
    "domain": "Revenus",
    "title": "Premier enfant : recul du revenu du travail des mères en début de carrière",
    "metric": "−18 % en moyenne",
    "summary": "Dans trois cohortes françaises sorties d’études en 1998, 2004 et 2010, le revenu mensuel du travail des mères est estimé en moyenne 18 % sous leur trajectoire prévue sans naissance, sur l’année de naissance du premier enfant et les trois suivantes. L’analyse groupée ne met pas en évidence de baisse comparable chez les pères. Les périodes sans emploi comptent pour zéro dans ce revenu du travail.",
    "tags": [
      "revenus",
      "emploi",
      "premier enfant",
      "maternité",
      "paternité",
      "France",
      "diplôme"
    ],
    "source": {
      "label": "Mesurer les effets de la naissance d’un enfant en début de carrière — tableaux 4 et 5, p. 60",
      "publisher": "Bazen, Joutard et Périvier — Économie et Statistique, revue de l’Insee",
      "url": "https://www.insee.fr/fr/statistiques/fichier/9193584/03_ES551_Bazen-et-al_FR.pdf",
      "date": "17 décembre 2026 ; enquêtes Génération 1998, 2004 et 2010"
    },
    "additionalSources": [
      {
        "label": "Dispositifs d’enquêtes — les enquêtes Génération",
        "publisher": "Céreq",
        "url": "https://bilan-programme.cereq.fr/cereq/dispositifs-enquetes.php",
        "date": "2025–2026"
      },
      {
        "label": "Effets de la parentalité le long de la distribution des salaires",
        "publisher": "Pora et Wilner — Insee, document de travail",
        "url": "https://www.insee.fr/fr/statistiques/4226400",
        "date": "octobre 2019"
      }
    ],
    "confidence": "moyenne",
    "lastChecked": "20 décembre 2026",
    "nuance": "Vérifié le 20 décembre 2026 dans l’étude publiée le 17 décembre (figure III et tableaux 4 et 5). Pour les mères, la baisse estimée du taux d’emploi est de 18,5 points ; celle du revenu mensuel est de 42 % avec au plus le bac et de 6 % avec un diplôme du supérieur. Chez les pères au plus bacheliers sortis en 2010, les auteurs relèvent une légère baisse du revenu mensuel, absente chez ceux sortis en 1998. Les 18 % ne mesurent ni le taux horaire, ni une différence de salaire à poste égal, ni le revenu incluant les prestations. La comparaison repose sur une trajectoire sans naissance estimée ; le recul du revenu et de l’emploi avant la grossesse chez les mères au plus bachelières empêche d’interpréter l’estimation de 42 % comme un effet causal isolé. Le suivi concerne le début de carrière de trois cohortes passées et ne mesure pas la situation des nouveaux parents en 2026.",
    "translations": {
      "en": {
        "title": "First child: lower labour earnings for mothers early in their careers",
        "summary": "Across three French cohorts who left education in 1998, 2004 and 2010, mothers’ monthly labour earnings were estimated to be 18% below their predicted path without a birth, on average over the year of the first birth and the next three years. The pooled analysis does not find a comparable decline for fathers. Periods without employment count as zero in this earnings measure.",
        "nuance": "Checked on 20 December 2026 against the study published on 17 December (figure III and tables 4 and 5). Mothers’ estimated employment rate fell by 18.5 percentage points; estimated monthly earnings fell by 42% for those with at most an upper secondary diploma and 6% for those with a tertiary degree. Among fathers with at most an upper secondary diploma, the authors report a slight monthly earnings decline in the 2010 cohort, absent in the 1998 cohort. The 18% estimate does not measure hourly pay, a pay gap for identical jobs, or income including benefits. The benchmark is a modelled path without a birth; earnings and employment already fell before pregnancy among mothers with at most an upper secondary diploma, preventing a causal interpretation of the 42% estimate in isolation. The study covers the early careers of three past cohorts and does not measure outcomes for new parents in 2026.",
        "sourcePopulation": "Women and men in France who left initial education in 1998, 2004 or 2010 and became first-time parents during the following seven years, excluding births during education. Céreq Génération surveys, with follow-up through 2017 for the last cohort. The source’s statistical categories do not measure chromosomes.",
        "tags": [
          "income",
          "employment",
          "first child",
          "motherhood",
          "fatherhood",
          "France",
          "education level"
        ]
      }
    }
  },
  {
    "id": "femmes-promotions-internes-france-2012-2022",
    "side": "femmes",
    "angle": "désavantage_subi",
    "domain": "Travail",
    "title": "Promotions internes : un taux féminin plus faible dans l’échantillon Insee",
    "metric": "3,6 % F / 4,1 % H",
    "summary": "Une promotion désigne ici un changement de profession vers un niveau supérieur dans une hiérarchie reconstituée pour chaque entreprise. Dans le champ privé étudié en France hexagonale, l’Insee mesure en moyenne annuelle 3,6 % de femmes promues et 4,1 % d’hommes sur les mobilités de 2012–2022, hors 2016. Le dénominateur est l’ensemble des salariés de chaque sexe du champ, pas seulement les candidats ou les personnes restant chez le même employeur.",
    "tags": [
      "travail",
      "promotion",
      "carrière",
      "mobilité interne",
      "France",
      "Insee"
    ],
    "source": {
      "label": "Promotions internes — figure 3 page 4, ajustements pages 5–8, champ et méthode pages 12–13",
      "publisher": "Insee",
      "url": "https://www.insee.fr/fr/statistiques/fichier/9092585/FPORSOC26-D2.pdf",
      "date": "3 décembre 2026 ; bases 2011–2022, mobilités 2012–2022 hors 2016"
    },
    "additionalSources": [
      {
        "label": "Au sein des entreprises, les femmes sont surreprésentées au bas de la hiérarchie et sont moins souvent promues",
        "publisher": "Insee",
        "url": "https://www.insee.fr/fr/statistiques/9092585?sommaire=9092603",
        "date": "3 décembre 2026"
      },
      {
        "label": "Données du dossier sur les promotions — Figure 3, B6:C6 ; Figure 4, B6:D6",
        "publisher": "Insee",
        "url": "https://www.insee.fr/fr/statistiques/fichier/9092585/FPORSOC26-D2.xlsx",
        "date": "3 décembre 2026"
      }
    ],
    "confidence": "moyenne",
    "lastChecked": "5 décembre 2026",
    "nuance": "Vérifié le 5 décembre 2026 dans le dossier Insee paru le 3 décembre : figure 3 page 4 et méthode pages 12–13, concordantes avec le fichier Excel. L’écart brut est de 0,5 point, soit 12,2 % relativement au taux masculin ; il ne s’agit pas de 12,2 points. À âge et contrat donnés, il vaut 10,6 % ; avec le secteur fixé, 3,3 % ; avec entreprise et niveau initial également fixés, 6,8 % ; en tenant aussi compte de la quotité de travail (part d’un temps plein), 3,9 %, intervalle publié de −6,0 à −1,8 %. Ces estimations ne sont pas une mesure causale de discrimination : candidatures, aspirations et autres caractéristiques ne sont pas toutes observées. Les hiérarchies sont reconstituées en supposant les mobilités majoritairement ascendantes ; une promotion sans changement de profession et une progression par changement d’employeur ne sont pas identifiées. Les 52 739 unités légales retenues représentent 49,2 % des contrats ordinaires privés de 2011–2022 et surreprésentent les grandes structures et les emplois qualifiés. Le résultat ne décrit pas tous les salariés ni la situation de 2026.",
    "translations": {
      "en": {
        "title": "Internal promotions: a lower rate for women in the INSEE sample",
        "summary": "A promotion here means a change of occupation to a higher level in a hierarchy reconstructed for each enterprise. For the private-sector study population in metropolitan France, INSEE measures annual averages of 3.6% of women and 4.1% of men promoted over transitions in 2012–2022, excluding 2016. The denominator includes all employees of each sex in scope, not only applicants or employees staying with the same employer.",
        "nuance": "Checked on 5 December 2026 against the INSEE report published on 3 December: figure 3 on page 4 and methods on pages 12–13 agree with the Excel tables. The unadjusted gap is 0.5 percentage points, or 12.2% relative to the male rate, not 12.2 percentage points. At fixed age and contract it is 10.6%; adding sector gives 3.3%; also holding enterprise and initial hierarchical level fixed gives 6.8%; also holding working-time fraction fixed gives 3.9%, with a published interval from −6.0 to −1.8%. These estimates do not identify causal discrimination: applications, aspirations and other characteristics are not all observed. Hierarchies assume most occupational moves are upward; promotions without an occupational change and progression through a change of employer are not identified. The 52,739 legal units selected represent 49.2% of ordinary private-sector contracts in 2011–2022 and overrepresent large organisations and skilled jobs. The findings cover neither all employees nor conditions in 2026.",
        "sourcePopulation": "Employees aged 15–70 in metropolitan France, private enterprises with at least 10 employees each year and 10 internal moves in 2012–2022; ordinary contracts exceeding 120 hours a year, excluding apprentices, interns, subsidised contracts, agency workers and private-household employees; hourly pay between 0.8 and 2,000 times the minimum wage. All-employee databases 2011–2022, excluding 2016 transitions. Source sex categories do not measure chromosomes.",
        "tags": [
          "work",
          "promotion",
          "career",
          "internal mobility",
          "France",
          "INSEE"
        ]
      }
    }
  },
  {
    "id": "femmes-dependance-financiere-france-2023",
    "side": "femmes",
    "angle": "désavantage_subi",
    "domain": "Revenus",
    "title": "Dépendance financière : davantage de femmes selon l’indicateur de l’Insee",
    "metric": "21 % F / 8 % H",
    "summary": "Le niveau de vie autonome est une estimation des ressources attribuées à chacun sans mise en commun, tenant compte des enfants à charge. Selon l’Insee, en 2023, 21 % des femmes et 8 % des hommes de 25 ans ou plus du champ étudié ont un niveau de vie autonome inférieur au seuil de pauvreté, alors que celui de leur ménage est supérieur à ce seuil. La comparaison porte sur la France hexagonale et inclut les personnes en couple ou non.",
    "tags": [
      "revenus",
      "autonomie financière",
      "ménage",
      "pauvreté",
      "France",
      "Insee"
    ],
    "source": {
      "label": "Dossier sur la dépendance financière — figure 6 et méthodes, pages 9–13 du PDF autonome",
      "publisher": "Insee",
      "url": "https://www.insee.fr/fr/statistiques/fichier/9092587/FPORSOC26-D3.pdf",
      "date": "3 décembre 2026 ; données 2023"
    },
    "additionalSources": [
      {
        "label": "44 % des femmes étaient en situation de dépendance financière vis-à-vis de leur conjoint en 1975, elles sont 21 % en 2023",
        "publisher": "Insee",
        "url": "https://www.insee.fr/fr/statistiques/9092587?sommaire=9092603",
        "date": "3 décembre 2026"
      },
      {
        "label": "Présentation statistique de l’enquête Revenus fiscaux et sociaux 2023 — données administratives et champ",
        "publisher": "Insee",
        "url": "https://www.insee.fr/fr/metadonnees/source/operation/s2263/presentation",
        "date": "23 novembre 2026"
      }
    ],
    "confidence": "moyenne",
    "lastChecked": "4 décembre 2026",
    "nuance": "Mesure conventionnelle, pas observation des ressources après une séparation ni du contrôle de l’argent dans le ménage. Les revenus, impôts, prestations non individuels et charges d’enfants sont répartis selon les hypothèses du dossier. Les revenus du patrimoine financier et certaines prestations sont exclus pour la comparaison historique ; le seuil utilisé vaut 1 225 euros mensuels par unité de consommation en 2023, contre 1 288 euros sur le périmètre complet. Les 21 % portent sur l’ensemble des femmes de 25 ans ou plus du champ ; parmi les femmes en couple, le dossier donne 31 %, avec un autre dénominateur. Pour les personnes seules, niveau de vie autonome et niveau de vie du ménage coïncident. Le résultat ne mesure ni une intention du conjoint ni une cause unique. En 1975, les parts correspondantes étaient de 44 % pour les femmes et 7 % pour les hommes.",
    "translations": {
      "en": {
        "title": "Financial dependence: more women affected under the INSEE indicator",
        "summary": "Autonomous living standards estimate the resources attributed to each person without pooling, taking dependent children into account. INSEE finds that in 2023, 21% of women and 8% of men aged 25 and over in the study population had autonomous living standards below the poverty threshold while their household living standards exceeded it. The comparison covers metropolitan France and includes people living with or without a partner.",
        "nuance": "This is a measure based on conventions, not an observation of resources after separation or control over money within the household. Non-individual income, taxes, benefits and child-related needs are allocated according to the study’s assumptions. Income from financial assets and some benefits are excluded for historical comparability; the 2023 threshold is EUR 1,225 per month per consumption unit, compared with EUR 1,288 using the full income scope. The 21% refers to all women aged 25 and over in the study population; the report gives 31% among partnered women, a different denominator. For people living alone, autonomous and household living standards coincide. The result measures neither a partner’s intent nor a single cause. The corresponding shares in 1975 were 44% for women and 7% for men.",
        "sourcePopulation": "People aged 25 and over living in ordinary housing in metropolitan France, in households with non-negative declared income and a non-student reference person; 2023 Tax and Social Income Survey, indicator published in December 2026. Shares are calculated within each sex, not only among partnered people. Source sex categories do not measure chromosomes.",
        "tags": [
          "income",
          "financial autonomy",
          "household",
          "poverty",
          "France",
          "INSEE"
        ]
      }
    }
  },
  {
    "id": "hommes-vih-couverture-traitement-monde-2025",
    "side": "hommes",
    "angle": "désavantage_subi",
    "domain": "Santé",
    "title": "VIH : une couverture du traitement plus faible chez les hommes dans l’estimation mondiale",
    "metric": "74 % H / 84 % F",
    "summary": "Le VIH, virus de l’immunodéficience humaine, affaiblit les défenses immunitaires. Les traitements antirétroviraux freinent sa multiplication. Pour 2025, l’ONUSIDA estime que 74 % des hommes de 15 ans ou plus vivant avec le VIH reçoivent ce traitement, contre 84 % des femmes du même âge vivant avec le VIH, dans le monde. Le dénominateur inclut les infections estimées, diagnostiquées ou non.",
    "tags": [
      "santé",
      "VIH",
      "traitement",
      "accès aux soins",
      "Monde",
      "ONUSIDA"
    ],
    "source": {
      "label": "Fact sheet 2026 — page 1 : couverture du traitement chez les femmes et hommes de 15 ans ou plus",
      "publisher": "ONUSIDA",
      "url": "https://www.unaids.org/sites/default/files/2026-11/20261124_Global_HIV_Factsheet.pdf",
      "date": "novembre 2026 ; estimations 2025"
    },
    "additionalSources": [
      {
        "label": "Ending AIDS Starts With Access — pages 50–51 : couverture et effectifs sans traitement selon les régions",
        "publisher": "ONUSIDA",
        "url": "https://www.unaids.org/sites/default/files/2026-11/2026-WAD-report_0.pdf",
        "date": "24 novembre 2026 ; estimations 2025"
      },
      {
        "label": "Methods for deriving UNAIDS HIV estimates — pages 1–4 : modèles et bornes d’incertitude",
        "publisher": "ONUSIDA",
        "url": "https://www.unaids.org/sites/default/files/2026-11/GAU2026-report_Annex-Methods.pdf",
        "date": "novembre 2026"
      },
      {
        "label": "HIV and AIDS — définition du VIH et traitement antirétroviral",
        "publisher": "Organisation mondiale de la Santé",
        "url": "https://www.who.int/news-room/fact-sheets/detail/hiv-aids",
        "date": "27 juillet 2026"
      }
    ],
    "confidence": "moyenne",
    "lastChecked": "30 novembre 2026",
    "nuance": "Bornes d’incertitude ONUSIDA : 56–88 % pour les hommes et 63 % à plus de 98 % pour les femmes ; elles ne donnent pas un intervalle de l’écart entre sexes. Ces estimations combinent modèles et données nationales, sans mesurer un refus individuel de soins ni une cause unique. Un taux de couverture plus élevé peut coexister avec davantage de personnes non traitées : en Afrique orientale et australe, le rapport estime 1,5 million de femmes de 15 ans ou plus sans traitement, contre 1,4 million d’hommes en 2025. Le résultat mondial ne décrit pas chaque pays, ni la situation de novembre 2026.",
    "translations": {
      "en": {
        "title": "HIV: lower treatment coverage among men in the global estimate",
        "summary": "HIV, the human immunodeficiency virus, weakens the immune system. Antiretroviral medicines suppress its replication. For 2025, UNAIDS estimates that 74% of men aged 15 and over living with HIV were receiving this treatment worldwide, compared with 84% of women of the same age living with HIV. The denominator includes estimated infections, diagnosed or not.",
        "nuance": "UNAIDS uncertainty bounds are 56–88% for men and 63% to over 98% for women; they do not provide an interval for the difference between sexes. These estimates combine models and national data and do not measure individual denial of care or a single cause. Higher coverage can coexist with more untreated people: in eastern and southern Africa, the report estimates 1.5 million women aged 15 and over without treatment, compared with 1.4 million men in 2025. The global result does not describe every country or the situation in November 2026.",
        "sourcePopulation": "Population measured: males and females aged 15 and over living with HIV in UNAIDS global estimates for 2025, whether diagnosed or not. Treatment coverage is calculated within each sex. Source categories do not measure chromosomes.",
        "tags": [
          "health",
          "HIV",
          "treatment",
          "access to care",
          "World",
          "UNAIDS"
        ]
      }
    }
  },
  {
    "id": "hommes-tuberculose-cas-estimes-monde-2025",
    "side": "hommes",
    "angle": "désavantage_subi",
    "domain": "Santé",
    "title": "Tuberculose : davantage de cas estimés chez les hommes de 15 ans ou plus",
    "metric": "5,7 M H / 3,7 M F",
    "summary": "La tuberculose est une maladie infectieuse bactérienne qui atteint le plus souvent les poumons et peut se transmettre par l’air. Pour 2025, l’OMS estime 5,7 millions de cas chez les hommes de 15 ans ou plus, contre 3,7 millions chez les femmes du même âge dans le monde. Il s’agit de nouveaux épisodes de maladie, incluant les rechutes, pas seulement des diagnostics déclarés aux autorités. Les moins de 15 ans sont comptés séparément.",
    "tags": [
      "santé",
      "tuberculose",
      "maladie infectieuse",
      "incidence estimée",
      "Monde",
      "OMS"
    ],
    "source": {
      "label": "Global tuberculosis report 2026 — page 7 : cas estimés par sexe chez les 15 ans ou plus",
      "publisher": "Organisation mondiale de la Santé",
      "url": "https://www.who.int/publications/i/item/9789240126480",
      "date": "12 novembre 2026 ; estimations 2025"
    },
    "additionalSources": [
      {
        "label": "Rapport OMS 2026 — chapitre 1.1 TB incidence : âge, sexe, intervalles et limites",
        "publisher": "Organisation mondiale de la Santé",
        "url": "https://www.who.int/teams/global-programme-on-tuberculosis-and-lung-health/tb-reports/global-tuberculosis-report-2026/tb-disease-burden/1-1-tb-incidence",
        "date": "12 novembre 2026 ; données 2025"
      },
      {
        "label": "Annexe technique du rapport mondial sur la tuberculose 2026 — section 7.1, pages 49–50",
        "publisher": "Organisation mondiale de la Santé",
        "url": "https://cdn.who.int/media/docs/default-source/hq-tuberculosis/technical-appendix-global-tuberculosis-report-2026.pdf?sfvrsn=ff78e7ba_7",
        "date": "12 novembre 2026"
      },
      {
        "label": "Tuberculosis — définition de la maladie et distinction avec l’infection",
        "publisher": "Organisation mondiale de la Santé",
        "url": "https://www.who.int/news-room/fact-sheets/detail/tuberculosis",
        "date": "12 novembre 2026"
      }
    ],
    "confidence": "moyenne",
    "lastChecked": "15 novembre 2026",
    "nuance": "Vérifié le 15 novembre 2026 dans le rapport OMS paru le 12 novembre : page 7 (feuille 23 du PDF), chapitre numérique 1.1 et annexe méthodologique 2026, section 7.1, pages 49–50. Intervalles d’incertitude à 95 % : hommes 4,1–7,3 millions ; femmes 2,6–4,7 millions. La ventilation s’appuie selon les pays sur les notifications et sur des modèles informés par des enquêtes de prévalence, qui mesurent les personnes malades à un moment donné ; l’incertitude est plus grande sans enquête nationale. Ces effectifs ne sont pas des taux dans la population de chaque sexe ni une comparaison ajustée selon l’âge ou le pays. Aucun risque relatif individuel ou écart de mortalité par sexe n’en est déduit. Les estimations de l’Inde sont en cours de réexamen ; l’OMS déconseille de comparer directement les chiffres issus d’éditions différentes. Les 1,2 million de cas estimés chez les moins de 15 ans ne sont pas répartis entre filles et garçons dans ce résumé. Aucune cause biologique, comportementale ou sociale unique n’est établie par cette comparaison.",
    "translations": {
      "en": {
        "title": "Tuberculosis: more estimated cases among men aged 15 or over",
        "summary": "Tuberculosis is a bacterial infectious disease that most often affects the lungs and can spread through the air. For 2025, WHO estimates 5.7 million cases among men aged 15 or over, compared with 3.7 million among women of the same age worldwide. These are new episodes of disease, including relapses, not only diagnoses reported to authorities. Children under 15 are counted separately.",
        "nuance": "Checked on 15 November 2026 against the WHO report released on 12 November: printed page 7 (PDF sheet 23), digital section 1.1 and the 2026 technical appendix, section 7.1, pages 49–50. The 95% uncertainty intervals are 4.1–7.3 million for men and 2.6–4.7 million for women. Depending on the country, disaggregation uses notifications or models informed by prevalence surveys, which measure people with disease at a given time; uncertainty is greater without national surveys. These counts are neither rates within each sex’s population nor comparisons adjusted for age or country. No individual relative risk or sex-specific mortality gap is inferred. Estimates for India are under review; WHO warns against direct comparisons between editions. The 1.2 million estimated cases among children under 15 are not divided into girls and boys in this summary. No single biological, behavioural or social cause is established by this comparison.",
        "sourcePopulation": "Men and women aged 15 or over in WHO global estimates of incident tuberculosis for 2025, published in the 2026 report. Children under 15 form a separate group. Estimates draw on surveillance, surveys and models; the source’s sex categories do not measure chromosomes.",
        "tags": [
          "health",
          "tuberculosis",
          "infectious disease",
          "estimated incidence",
          "World",
          "WHO"
        ]
      }
    }
  },
  {
    "id": "femmes-episodes-depressifs-france-2024",
    "side": "femmes",
    "domain": "Santé",
    "title": "Épisodes dépressifs repérés par questionnaire plus fréquents chez les femmes",
    "metric": "18,2 % F / 12,8 % H",
    "summary": "Dans le Baromètre de Santé publique France 2024, 18,2 % des femmes et 12,8 % des hommes de 18 à 79 ans répondent aux critères d’un épisode dépressif caractérisé au cours des douze derniers mois. Il s’agit d’au moins deux semaines de tristesse ou de perte d’intérêt, avec d’autres symptômes et une perturbation des activités, repérées par questionnaire. Ces taux reposent sur les symptômes rapportés, pas seulement sur les diagnostics médicaux.",
    "tags": [
      "santé mentale",
      "dépression",
      "questionnaire",
      "déclaration",
      "France"
    ],
    "source": {
      "label": "Épisodes dépressifs : prévalence et recours aux soins — Baromètre 2024, tableaux 1 et 2, méthode page 2",
      "publisher": "Santé publique France",
      "url": "https://www.santepubliquefrance.fr/sites/default/files/cadic_files/documents/spf00006265.pdf",
      "date": "décembre 2025 ; données 2024"
    },
    "additionalSources": [
      {
        "label": "Prévalence des épisodes dépressifs en France chez les 18-85 ans — limites du repérage par questionnaire",
        "publisher": "Santé publique France / Bulletin épidémiologique hebdomadaire",
        "url": "https://beh.santepubliquefrance.fr/beh/2023/2/2023_2_1.html",
        "date": "14 février 2023 ; méthode du Baromètre 2021, pas chiffres 2024"
      },
      {
        "label": "Parler de son mal-être ou de ses difficultés psychologiques — CoviPrev mai 2022-septembre 2023",
        "publisher": "Santé publique France / Bulletin épidémiologique hebdomadaire",
        "url": "https://beh.santepubliquefrance.fr/beh/2026/8/2026_8_1.html",
        "date": "24 mars 2026"
      },
      {
        "label": "Differences in the Expression of Symptoms in Men Versus Women with Depression: A Systematic Review and Meta-analysis",
        "publisher": "Harvard Review of Psychiatry / Cavanagh et al.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28059934/",
        "date": "2017 ; 32 études, populations cliniques et communautaires"
      }
    ],
    "confidence": "forte",
    "lastChecked": "6 novembre 2026",
    "nuance": "Vérifié le 6 novembre 2026 : tableau 1 et méthode page 2 du Baromètre 2024. Prévalences pondérées : femmes 18,2 % (intervalle de confiance à 95 % : 17,5–18,9), hommes 12,8 % (12,2–13,4). Le questionnaire CIDI-SF, une série standardisée de questions sur les symptômes, repère les épisodes des douze derniers mois ; il ne compte pas seulement les personnes diagnostiquées ou qui consultent. Reconnaissance des symptômes, mémoire, disposition à les rapporter et participation à l’enquête peuvent affecter la mesure. Des différences d’expression et des normes de contrôle émotionnel peuvent contribuer au sous-repérage masculin, sans correction chiffrée disponible pour cette enquête : on ne peut ni annuler ni inverser l’écart observé. La différence n’est pas statistiquement établie chez les 70–79 ans ; les mineurs et les 80 ans ou plus ne sont pas couverts. L’écart de recours thérapeutique relève d’un autre indicateur. Aucune cause sociale ou biologique unique, ni proportion causale de l’écart, n’est déduite.",
    "translations": {
      "en": {
        "title": "Questionnaire-identified depressive episodes are more frequent among women",
        "summary": "In the 2024 Santé publique France Health Barometer, 18.2% of women and 12.8% of men aged 18–79 met questionnaire criteria for a major depressive episode in the preceding twelve months: at least two weeks of sadness or loss of interest, other symptoms and disruption of usual activities. These rates rely on reported symptoms, not only on medical diagnoses.",
        "nuance": "Checked on 6 November 2026 against Table 1 and page 2 of the 2024 Barometer. Weighted prevalence: women 18.2% (95% confidence interval 17.5–18.9), men 12.8% (12.2–13.4). CIDI-SF is a standardized symptom questionnaire; respondents need not have a diagnosis or seek care. Symptom recognition, recall, willingness to report and survey participation can affect measurement. Differences in expression and emotional-control norms may contribute to under-detection among men, but no numerical correction is available for this survey; the observed gap cannot be cancelled or reversed on that basis. The sex difference is not statistically established among 70–79-year-olds; minors and people aged 80 or over are outside scope. Treatment use is a separate indicator. No single social or biological cause, or causal share of the gap, is inferred.",
        "sourcePopulation": "Adults aged 18–79 in the 2024 Santé publique France Health Barometer, mainland France, Guadeloupe, Martinique, French Guiana and Réunion, excluding Mayotte; 34,795 usable prevalence responses. Women/men are the source categories; chromosomes are not measured.",
        "tags": [
          "mental health",
          "depression",
          "questionnaire",
          "self-report",
          "France"
        ]
      }
    }
  },
  {
    id: "femmes-direction-encadrement-monde-2025",
    side: "femmes",
    domain: "Travail",
    title: "Femmes minoritaires dans les fonctions de direction et d’encadrement",
    metric: "30,5 %",
    summary: "L’Organisation internationale du Travail (OIT) estime que les femmes occupent 30,5 % des postes de direction et d’encadrement dans le monde en 2025, contre 24,5 % en 2000. Il s’agit des professions de management — organiser et diriger des activités — selon la classification internationale des professions, à plusieurs niveaux de responsabilité.",
    tags: ["direction", "encadrement", "management", "emploi", "Monde", "OIT"],
    source: {
      label: "Women in business and management: Scaling success — pages 16 et 18, figure 6, estimations modélisées OIT d’avril 2026",
      publisher: "Organisation internationale du Travail",
      url: "https://www.ilo.org/sites/default/files/2026-10/9789220437100_Women%20in%20Business_Embargo.pdf",
      date: "3 novembre 2026 ; estimation 2025",
    },
    additionalSources: [
      { label: "Indicateur 5.5.2 — définitions, dénominateur, limites et agrégation mondiale", publisher: "ONU / OIT", url: "https://unstats.un.org/sdgs/metadata/files/Metadata-05-05-02.pdf", date: "27 mars 2026" },
      { label: "Women in business and management — FAQ : distinction entre estimations mondiales et enquête entreprises", publisher: "ILOSTAT / OIT", url: "https://ilostat.ilo.org/dataviz/wibm/", date: "3 novembre 2026 ; consulté le 4 novembre 2026" },
    ],
    translations: {
      en: {
        title: "Women are a minority in managerial positions worldwide",
        summary: "The International Labour Organization (ILO) estimates that women held 30.5% of managerial positions worldwide in 2025, compared with 24.5% in 2000. These are management occupations — organizing and directing activities — under the international occupational classification, covering several levels of responsibility.",
        nuance: "Checked on 4 November 2026 against pages 16 and 18 (figure 6) of the ILO report published on 3 November: 30.5% in 2025 versus 24.5% in 2000, using the April 2026 modelled estimates. The denominator is everyone employed in these occupations, not all women, employees or enterprises. The measure includes several management levels; it is not limited to CEOs and does not cover every occupation classified as cadre in France. SDG 5.5.2 metadata warn that the aggregate share does not capture differences in responsibilities and depends on the quality of occupational statistics; global aggregates include estimated national values where observations are missing. This figure is separate from the 2025 ILO survey of 11,957 enterprises in 99 countries, whose findings describe respondents and are not representative of all enterprises. A share of positions measures neither individual promotion chances nor discrimination conditional on qualifications and career histories. No single cause, French proportion or pay comparison is inferred.",
        sourcePopulation: "Employed people in managerial occupations within major group 1 of the International Standard Classification of Occupations (ISCO-08 or ISCO-88); ILO global estimate for 2025, April 2026 edition, drawing notably on national labour force and household surveys. Women/men are the source categories; chromosomes are not measured.",
        tags: ["leadership", "management", "employment", "World", "ILO"],
      },
    },
    confidence: "forte",
    lastChecked: "4 novembre 2026",
    nuance: "Vérifié le 4 novembre 2026 dans le rapport OIT publié le 3 novembre, pages 16 et 18 (figure 6) : 30,5 % en 2025, contre 24,5 % en 2000, selon les estimations modélisées d’avril 2026. Le dénominateur est l’ensemble des personnes occupant ces professions, pas l’ensemble des femmes, des salariés ou des entreprises. Le champ inclut plusieurs niveaux de management ; il ne se limite pas aux directions générales et ne correspond pas à tous les cadres au sens français. Les métadonnées de l’indicateur 5.5.2 signalent que la part globale ne décrit pas les différences de responsabilités et dépend de la qualité des statistiques par profession ; les agrégats mondiaux incluent des valeurs nationales estimées lorsqu’elles manquent. Ce chiffre ne provient pas de l’enquête OIT 2025 auprès de 11 957 entreprises de 99 pays, dont les résultats décrivent les répondants, sans représentativité de toutes les entreprises. Une part de postes ne mesure pas la probabilité individuelle de promotion ni une discrimination à qualifications et parcours comparables. Aucune cause unique, proportion française ou comparaison de rémunération n’est déduite.",
  },
  {
    id: "femmes-renoncement-sortir-seules-securite-france-2025",
    side: "femmes",
    angle: "perception",
    domain: "Autonomie",
    title: "Renoncer à sortir seul pour sa sécurité : plus fréquent chez les femmes",
    metric: "32 % F / 11 % H",
    summary:
      "Dans l’enquête Vécu et ressenti en matière de sécurité (VRS) de 2025, 32 % des femmes et 11 % des hommes déclarent renoncer souvent ou de temps en temps à sortir seuls de chez eux pour des raisons de sécurité. Le champ couvre les adultes en logement ordinaire en France métropolitaine, Martinique, Guadeloupe et à La Réunion.",
    tags: ["sécurité", "sorties", "mobilité", "sentiment d'insécurité", "France", "comparaison"],
    source: {
      label: "Vécu et ressenti en matière de sécurité — rapport d’enquête, édition 2025, pages 22 et 25 (figure 18), méthode pages 58-61",
      publisher: "SSMSI / Ministère de l’Intérieur",
      url: "https://statistiques.interieur.gouv.fr/ssmsi/files/ssmsi/2026-10/SSMSI_VRS_2026.pdf",
      date: "29 octobre 2026 ; perceptions recueillies en 2025",
    },
    additionalSources: [
      {
        label: "Présentation du rapport VRS, édition 2025, et avertissements méthodologiques",
        publisher: "SSMSI",
        url: "https://statistiques.interieur.gouv.fr/ssmsi/publications/vecu-et-ressenti-en-matiere-de-securite-victimation-delinquance-et-sentiment-0",
        date: "29 octobre 2026",
      },
    ],
    translations: {
      en: {
        title: "Women more often report avoiding going out alone for safety reasons",
        summary:
          "In the 2025 French Vécu et ressenti en matière de sécurité (VRS) survey, 32% of women and 11% of men reported often or sometimes forgoing going out alone from home for safety reasons. The scope covers adults living in private households in metropolitan France, Martinique, Guadeloupe and Réunion.",
        nuance:
          "Checked on 29 October 2026 against pages 22 and 25 of the newly published SSMSI report: the threshold combines often and sometimes. These are proportions within each sex, not the sex composition of people who forgo outings. This self-reported behaviour and perception measure is neither an assault rate nor a count of people who never go out alone. The report uses internet responses with specific statistical weights to represent the target population for opinion and perception indicators, because collection modes can influence answers. Its 111,500 usable questionnaires cover all collection modes, not this indicator alone. The comparison is unadjusted; no single cause or responsibility of the other sex is established. It concerns perceptions collected in 2025, whereas the report’s main victimisation estimates refer to events in 2024. People in institutions, people without ordinary housing, minors, Guyane and Mayotte are outside the stated scope. The linked presentation page describes the same survey, not an independent confirmation.",
        sourcePopulation:
          "People aged 18 or over living in private households in metropolitan France, Martinique, Guadeloupe and Réunion; weighted internet responses in the 2025 core VRS survey for perception indicators. The source uses women/men categories and does not measure chromosomes.",
        tags: ["safety", "going out", "mobility", "feeling unsafe", "France", "comparison"],
      },
    },
    confidence: "forte",
    lastChecked: "29 octobre 2026",
    nuance:
      "Vérification du 29 octobre 2026 dans le nouveau rapport du Service statistique ministériel de la sécurité intérieure (SSMSI), pages 22 et 25 : le seuil regroupe souvent et de temps en temps. Les taux sont calculés au sein de chaque sexe, pas parmi les personnes qui renoncent à sortir. Ce comportement et ce ressenti déclarés ne sont ni un taux d’agression ni un décompte des personnes ne sortant jamais seules. Pour les perceptions, le rapport utilise les réponses par internet avec une pondération spécifique : des poids statistiques permettent de représenter la population visée. Le mode de collecte peut influencer les réponses. Les 111 500 questionnaires exploitables de l’enquête regroupent tous les modes de collecte, pas ce seul indicateur. La comparaison est brute, sans ajustement des caractéristiques comme l’âge ; elle n’établit aucune cause unique ni responsabilité de l’autre sexe. Les perceptions sont recueillies en 2025, tandis que les principaux décomptes de faits subis portent sur 2024. Sont hors du champ indiqué : personnes en institution ou sans logement ordinaire, mineurs, Guyane et Mayotte. La page de présentation décrit la même enquête, pas une confirmation indépendante.",
  },
  {
    id: "femmes-acces-fonctions-religieuses-reservees-hommes",
    side: "femmes",
    domain: "Religieux",
    title: "Certaines fonctions religieuses restent réservées aux hommes",
    metric: "Restrictions d'accès",
    summary:
      "Des restrictions d'accès sont documentées dans les trois traditions monothéistes : christianisme, judaïsme et islam. Dans l'Église catholique, l'ordination — le rite donnant accès aux fonctions de diacre, prêtre ou évêque — est réservée aux hommes baptisés. L'Église orthodoxe en Amérique exclut les femmes de la prêtrise et de l'épiscopat. Dans le judaïsme orthodoxe, le Rabbinical Council of America interdit à ses membres d'ordonner ou de recruter des femmes rabbins dans les institutions orthodoxes. En Égypte, Dar al-Ifta réserve aux hommes la direction des prières collectives comprenant des hommes. Dans le bouddhisme tibétain Gelug, l'accès des femmes au plus haut diplôme de philosophie, ouvrant certaines responsabilités, a été officiellement autorisé en 2012. Ce dernier cas est une ouverture historique, pas une interdiction actuelle. Aucun de ces faits ne mesure la proportion mondiale de dirigeants religieux.",
    tags: ["religieux", "accès aux fonctions", "ordination", "christianisme", "catholicisme", "orthodoxie", "judaïsme", "islam", "bouddhisme", "historique"],
    source: {
      label: "Code de droit canonique, canon 1024 : condition masculine de l'ordination",
      publisher: "Saint-Siège",
      url: "https://www.vatican.va/archive/cod-iuris-canonici/fra/documents/cic_libro4_cann1024-1025_fr.html",
      date: "texte en vigueur consulté le 7 octobre 2026",
    },
    additionalSources: [
      {
        label: "2015 Resolution: RCA Policy Concerning Women Rabbis : restrictions imposées aux membres",
        publisher: "Rabbinical Council of America",
        url: "https://rabbis.org/2015-resolution-rca-policy-concerning-women-rabbis/",
        date: "résolution de 2015, consultée le 7 octobre 2026",
      },
      {
        label: "Jewish Americans in 2020 : affiliation aux courants du judaïsme aux États-Unis",
        publisher: "Pew Research Center",
        url: "https://www.pewresearch.org/religion/2021/05/11/jewish-americans-in-2020/",
        date: "11 mai 2021, enquête 2019-2020",
      },
      {
        label: "2026 Geshema Exams : diplôme ouvert aux femmes en 2012 et accès aux responsabilités",
        publisher: "Tibetan Nuns Project",
        url: "https://tnp.org/2026-geshema-exams-another-record-number-of-nuns-take-exams/",
        date: "2 juillet 2026",
      },
      {
        label: "Conference on Women's Empowerment in Tibetan Buddhism : discussion de l'ordination complète",
        publisher: "Tibetan Nuns Project",
        url: "https://tnp.org/conference-on-womens-empowerment-in-tibetan-buddhism/",
        date: "10 juin 2026, conférence des 20-21 mai 2026",
      },
      {
        label: "Nuns Take on Leadership of Dolma Ling Nunnery : direction confiée à trois religieuses en 2025",
        publisher: "Tibetan Nuns Project",
        url: "https://tnp.org/nuns-take-on-leadership-of-dolma-ling-nunnery/",
        date: "changement de direction célébré le 17 avril 2025",
      },
      {
        label: "About Master Cheng Yen : religieuse bouddhiste et fondatrice de Tzu Chi à Taïwan",
        publisher: "Tzu Chi Canada",
        url: "https://tzuchi.ca/master-cheng-yen/about-master-cheng-yen/",
        date: "biographie institutionnelle consultée le 7 octobre 2026",
      },
      {
        label: "Ordination of Women : position sur la prêtrise et l'épiscopat",
        publisher: "Orthodox Church in America",
        url: "https://www.oca.org/questions/priesthoodmonasticism/ordination-of-women",
        date: "page institutionnelle consultée le 7 octobre 2026",
      },
      {
        label: "A woman leading men in congregational prayers : avis religieux sur la direction des prières",
        publisher: "Dar al-Ifta d'Égypte",
        url: "https://www.dar-alifta.org/en/fatwa/details/10803/a-woman-leading-men-in-congregational-prayers",
        date: "21 juillet 2016, avis consulté le 7 octobre 2026",
      },
      {
        label: "Celebrations mark 25 years of women's ordination to the priesthood : premières ordinations en 1994",
        publisher: "Church of England",
        url: "https://www.churchofengland.org/media/press-releases/celebrations-mark-25-years-womens-ordination-priesthood",
        date: "2019, repère historique de 1994",
      },
      {
        label: "Church of England to have women bishops : autorisation de 2014",
        publisher: "Church of England",
        url: "https://www.churchofengland.org/media/press-releases/church-england-have-women-bishops",
        date: "14 juillet 2014",
      },
      {
        label: "Rabbi Sally Priesand '72 : une femme ordonnée rabbin en 1972",
        publisher: "Hebrew Union College",
        url: "https://huc.edu/impact_stories/rabbi-sally-priesand-72-2/",
        date: "commémoration des 50 ans de l'ordination de 1972",
      },
      {
        label: "The Beginnings of the Sanctuary : la Pythie, prêtresse d'Apollon à Delphes",
        publisher: "Site archéologique et musée de Delphes, ministère grec de la Culture",
        url: "https://delphi.culture.gr/the-beginnings-of-the-sanctuary/",
        date: "Antiquité grecque, notice consultée le 7 octobre 2026",
      },
      {
        label: "History of Delphi : fonctions masculines et oracle dans le sanctuaire",
        publisher: "Site archéologique et musée de Delphes, ministère grec de la Culture",
        url: "https://delphi.culture.gr/archaelogical-site/site-history/",
        date: "Antiquité grecque, notice consultée le 7 octobre 2026",
      },
    ],
    confidence: "forte",
    lastChecked: "12 octobre 2026",
    nuance:
      "Revue du 12 octobre 2026 : restrictions institutionnelles confirmées auprès du Saint-Siège, de l’OCA, du RCA et de Dar al-Ifta ; diplôme bouddhiste et ordination restent distingués. Les fonctions ne sont pas équivalentes : un imam dirige ici la prière, un rabbin enseigne et dirige une communauté, et un évêque exerce une responsabilité propre aux Églises concernées. Catholicisme et orthodoxie sont des branches du christianisme, pas deux religions supplémentaires. Une restriction à une fonction ne signifie pas l'exclusion de toute responsabilité. Le Rabbinical Council of America documente sa propre politique orthodoxe, pas celle de tout le judaïsme ; des initiatives orthodoxes d'ordination de femmes existent aussi, contestées par ce conseil. Dar al-Ifta est une autorité égyptienne, pas une autorité unique de tout l'islam ; son avis reconnaît des fonctions féminines d'enseignement et de conseil et mentionne une opinion minoritaire différente sur la prière. L'Église d'Angleterre ordonne des femmes prêtres depuis 1994 et a autorisé les femmes évêques en 2014. Sally Priesand a été ordonnée rabbin dans le judaïsme réformé américain en 1972. On ne peut qualifier ces ouvertures de marginales partout : 37 % des adultes juifs aux États-Unis se déclaraient réformés dans l'enquête Pew de 2020 ; ce chiffre mesure une affiliation, pas la proportion de femmes rabbins, et ne décrit pas le monde. Pour le bouddhisme, les exemples tibétains concernent notamment des institutions en Inde et au Népal, pas toute l'Asie. Le diplôme Geshema, comparable à un doctorat de philosophie bouddhiste dans la tradition Gelug, ouvre certaines responsabilités et n'est pas une ordination. En mai 2026, l'établissement de l'ordination complète des religieuses dans la tradition monastique tibétaine restait un sujet de conférence : cela ne prouve pas une interdiction universelle. Dolma Ling est passé d'un directeur homme à une direction par trois religieuses en 2025. À Taïwan, la religieuse Cheng Yen a fondé Tzu Chi en 1966. Dans le polythéisme grec antique, la Pythie, prêtresse d'Apollon à Delphes, délivrait les oracles, aux côtés de fonctions masculines. Les sources ne permettent ni un pourcentage mondial de dirigeants par sexe ni une série historique couvrant toutes les religions. La fiche ne mesure ni la participation des fidèles ni les chromosomes.",
    translations: {
      en: {
        title: "Some religious offices remain restricted to men",
        summary:
          "Restrictions on access are documented in the three monotheistic traditions: Christianity, Judaism and Islam. In the Catholic Church, ordination—the rite admitting someone to the offices of deacon, priest or bishop—is reserved for baptized men. The Orthodox Church in America excludes women from the priesthood and episcopacy. Within Orthodox Judaism, the Rabbinical Council of America prohibits its members from ordaining or hiring women rabbis in Orthodox institutions. In Egypt, Dar al-Ifta reserves leadership of congregational prayers attended by men to men. In the Gelug tradition of Tibetan Buddhism, women's access to the highest philosophy degree, opening certain leadership roles, was formally authorized in 2012. This last case is a historical opening, not a current prohibition. None of these facts measures the worldwide proportion of religious leaders.",
        nuance:
          "Reviewed on 12 October 2026: institutional restrictions checked against the Holy See, OCA, RCA and Dar al-Ifta; Buddhist degrees and ordination remain distinct. The offices are not equivalent: an imam here leads prayer, a rabbi teaches and leads a community, and a bishop holds an office specific to the churches concerned. Catholicism and Orthodoxy are branches of Christianity, not two additional religions. Restrictions on one office do not exclude every form of responsibility. The Rabbinical Council of America documents its own Orthodox policy, not that of all Judaism; Orthodox initiatives ordaining women also exist and are disputed by the council. Dar al-Ifta is an Egyptian authority, not a single authority for all Islam; its opinion recognizes women's teaching and advisory roles and mentions a different minority view on prayer. The Church of England has ordained women priests since 1994 and authorized women bishops in 2014. Sally Priesand was ordained a rabbi in American Reform Judaism in 1972. Such openings cannot be called marginal everywhere: 37% of Jewish adults in the United States identified as Reform in Pew's 2020 survey; this measures affiliation, not the proportion of women rabbis, and does not describe the world. The Tibetan Buddhist examples concern institutions notably in India and Nepal, not all Asia. The Geshema degree, comparable to a doctorate in Buddhist philosophy in the Gelug tradition, opens certain leadership roles and is not ordination. In May 2026, establishing full ordination for nuns within the Tibetan monastic tradition remained a conference topic; this does not prove a universal prohibition. Dolma Ling moved from a male principal to leadership by three nuns in 2025. In Taiwan, the Buddhist nun Cheng Yen founded Tzu Chi in 1966. In ancient Greek polytheism, the Pythia, Apollo's priestess at Delphi, delivered oracles alongside male offices. The sources provide neither a worldwide percentage of leaders by sex nor a historical series covering all religions. Neither adherents' participation nor chromosomes are measured.",
        sourcePopulation:
          "Selected institutions: Catholic Church, Orthodox Church in America, Rabbinical Council of America and Egypt's Dar al-Ifta; rules checked in October 2026. Buddhist context: Tibetan institutions in India and Nepal and Tzu Chi in Taiwan. Separate historical examples and Pew's 2020 survey of US Jewish adults do not constitute a worldwide census of leaders. Chromosomes were not measured.",
        tags: ["religion", "eligibility for offices", "ordination", "Christianity", "Catholicism", "Orthodoxy", "Judaism", "Islam", "Buddhism", "historical"],
      },
    },
  },
  {
    id: "femmes-activite-physique-hors-travail-jeunes-ue-2025",
    side: "femmes",
    domain: "Santé",
    title: "Activité physique hors travail 4 à 6 fois par semaine : moins déclarée par les jeunes femmes dans l'UE",
    metric: "16 % vs 20,6 %",
    summary:
      "Dans l'Union européenne en 2025, 16 % des femmes et 20,6 % des hommes de 16 à 29 ans déclarent une activité physique hors travail 4 à 6 fois durant une semaine habituelle. L'écart est de 4,6 points de pourcentage. Cette catégorie de fréquence n'inclut pas les personnes actives quotidiennement et ne mesure ni l'intensité ni la durée des séances.",
    tags: ["santé", "activité physique", "jeunes", "Union européenne", "fréquence déclarée"],
    source: {
      label: "Activité physique hors travail selon la fréquence, le sexe et l'âge (ilc_hch07b)",
      publisher: "Eurostat",
      url: "https://ec.europa.eu/eurostat/databrowser/view/ilc_hch07b/default/table?lang=en",
      date: "données 2025, consultation le 7 octobre 2026",
    },
    additionalSources: [
      {
        label: "Young people more likely to be physically active",
        publisher: "Eurostat",
        url: "https://ec.europa.eu/eurostat/en/web/products-eurostat-news/w/ddn-20261007-1",
        date: "7 octobre 2026",
      },
      {
        label: "EU-SILC : population et méthodologie de l'enquête sur les conditions de vie",
        publisher: "Eurostat",
        url: "https://ec.europa.eu/eurostat/cache/metadata/en/ilc_sieusilc.htm",
        date: "métadonnées mises à jour le 19 décembre 2025",
      },
    ],
    confidence: "forte",
    lastChecked: "7 octobre 2026",
    nuance:
      "Les taux concernent les 16-29 ans vivant en ménage privé, tous niveaux d'études réunis, dans l'enquête européenne sur les revenus et les conditions de vie (EU-SILC). Ce ne sont pas les parts des femmes et des hommes parmi les pratiquants. La catégorie 4 à 6 fois par semaine n'est pas un seuil « au moins 4 fois » : les fréquences quotidiennes sont distinctes. La même base donne, en France à 65-74 ans, 14,3 % des femmes contre 14,1 % des hommes pour cette catégorie ; à 75 ans ou plus, 9,2 % contre 9,9 %. Ces estimations ne démontrent ni un écart statistiquement significatif chez les seniors ni une différence de fréquentation des salles. Elles ne mesurent pas l'effort au travail, ne suivent pas les trajectoires de retraite et n'expliquent pas la mortalité. Les catégories femmes/hommes sont statistiques, sans mesure des chromosomes.",
    translations: {
      en: {
        title: "Physical activity outside work 4–6 times a week: less often reported by young women in the EU",
        summary:
          "In the European Union in 2025, 16% of women and 20.6% of men aged 16–29 reported physical activity outside work 4–6 times during a typical week, a gap of 4.6 percentage points. This frequency category excludes daily activity and measures neither session intensity nor duration.",
        nuance:
          "The rates cover people aged 16–29 in private households, across all education levels, in the EU Statistics on Income and Living Conditions survey (EU-SILC). They are not the sex composition of active people. The 4–6 times a week category does not mean at least four times: daily frequencies are separate. In France, the same table gives 14.3% for women versus 14.1% for men aged 65–74, and 9.2% versus 9.9% at age 75 or over. These estimates establish neither a statistically significant senior difference nor a difference in gym attendance. They do not measure occupational exertion, follow retirement trajectories or explain mortality. Female and male are statistical categories; chromosomes were not measured.",
        sourcePopulation:
          "Population measured: women and men aged 16–29 living in private households in the 27-country EU, all education levels combined, EU-SILC 2025. Older-age figures refer separately to France. Chromosomes were not measured.",
        tags: ["health", "physical activity", "young people", "European Union", "reported frequency"],
      },
    },
  },
  {
    id: "hommes-mpox-cas-signales-france-2026",
    side: "hommes",
    domain: "Santé",
    title: "Mpox : personnes de sexe masculin majoritaires parmi les cas signalés en France",
    metric: "89 % vs 11 %",
    summary:
      "La mpox, anciennement appelée « variole du singe », est une maladie virale pouvant provoquer de la fièvre et des lésions de la peau. Du 1er janvier au 31 août 2026, Santé publique France rapporte 359 cas : 321 personnes de sexe masculin (89 %) et 38 de sexe féminin (11 %). Ces parts décrivent les cas signalés à la surveillance française, pas le risque d'infection dans l'ensemble de chaque sexe.",
    tags: ["santé", "mpox", "surveillance", "France", "cas signalés"],
    source: {
      label: "Variole B (mpox) en France, du 1er janvier au 31 août 2026",
      publisher: "Santé publique France",
      url: "https://www.santepubliquefrance.fr/variole-b-mpox/bulletin-national/variole-b-mpox-en-france-du-1er-janvier-au-31-aout-2026",
      date: "2 octobre 2026, cas de janvier à août 2026",
    },
    additionalSources: [
      {
        label: "Mpox : notre action et surveillance épidémiologique",
        publisher: "Santé publique France",
        url: "https://www.santepubliquefrance.fr/variole-b-mpox/notre-action",
        date: "mise à jour du 26 août 2026",
      },
      {
        label: "Mpox : fiche d'information sur la maladie et sa transmission",
        publisher: "Organisation mondiale de la Santé",
        url: "https://www.who.int/news-room/fact-sheets/detail/mpox",
        date: "26 août 2024, contexte général",
      },
    ],
    confidence: "forte",
    lastChecked: "7 octobre 2026",
    nuance:
      "Le bulletin publié le 2 octobre 2026 concerne les cas signalés, dont 15 sans confirmation biologique. Trois cas concernent des enfants de moins de 15 ans : la série ne se limite pas aux adultes. La répartition par sexe n'est ni un taux d'incidence dans la population ni une comparaison ajustée pour l'âge, l'exposition ou le recours au diagnostic. Elle ne démontre aucune cause biologique ou sociale de l'écart. La surveillance dépend du signalement et ne dénombre pas nécessairement toutes les infections. Les catégories masculines et féminines sont celles du bulletin ; les chromosomes ne sont pas mesurés.",
    translations: {
      en: {
        title: "Mpox: males accounted for most cases reported in France",
        summary:
          "Mpox, formerly called monkeypox, is a viral disease that can cause fever and skin lesions. From 1 January to 31 August 2026, Santé publique France reported 359 cases: 321 males (89%) and 38 females (11%). These shares describe cases reported to French surveillance, not infection risk across the entire male or female population.",
        nuance:
          "The bulletin published on 2 October 2026 covers reported cases, including 15 without biological confirmation. Three cases involved children under 15, so the series is not limited to adults. The sex distribution is neither a population incidence rate nor a comparison adjusted for age, exposure or diagnostic access. It establishes no biological or social cause of the difference. Surveillance relies on reporting and may not count every infection. Male and female are the bulletin's statistical categories; chromosomes were not measured.",
        sourcePopulation:
          "Population measured by the source: 359 mpox cases reported to French surveillance from 1 January to 31 August 2026, classified as male or female; the series includes adults and three children under 15. Chromosomes were not measured.",
        tags: ["health", "mpox", "surveillance", "France", "reported cases"],
      },
    },
  },
  {
    id: "femmes-douleurs-declarees-11-sites-monde",
    side: "femmes",
    domain: "Santé",
    title: "Douleurs déclarées plus fréquentes chez les femmes dans une synthèse internationale",
    metric: "RR 1,08 à 1,83",
    summary:
      "Dans une étude de 6,1 millions de personnes issues d'enquêtes menées dans 118 pays et territoires entre 1990 et 2025, la prévalence modélisée des douleurs autodéclarées est plus élevée chez les femmes que chez les hommes pour chacun des 11 sites anatomiques étudiés. Les rapports de prévalence vont de 1,08 à 1,83 selon le site ; ils ne sont ni des taux individuels, ni des écarts en points.",
    tags: ["santé", "douleur autodéclarée", "prévalence", "femmes hommes", "enquêtes internationales"],
    source: {
      label: "Global and regional reference curves for pain across the lifespan in 6.1 million individuals in 118 countries",
      publisher: "Nature Medicine, Fillingim et al.",
      url: "https://www.nature.com/articles/s41591-026-04696-w",
      date: "5 octobre 2026, enquêtes 1990-2025",
    },
    additionalSources: [
      {
        label: "Demographic variation in pain across 22 countries",
        publisher: "Communications Medicine, Macchia et al.",
        url: "https://pubmed.ncbi.nlm.nih.gov/40325153/",
        date: "5 mai 2025, indicateur distinct",
      },
      {
        label: "IASP Announces Revised Definition of Pain",
        publisher: "International Association for the Study of Pain",
        url: "https://www.iasp-pain.org/publications/iasp-news/iasp-announces-revised-definition-of-pain/",
        date: "16 juillet 2020",
      },
    ],
    translations: {
      en: {
        title: "Self-reported pain was more prevalent among women in an international synthesis",
        summary:
          "In a study of 6.1 million people from surveys conducted in 118 countries and territories between 1990 and 2025, modeled self-reported pain prevalence was higher among women than men at each of 11 anatomical sites. Prevalence ratios ranged from 1.08 to 1.83 by site; they are neither individual prevalence rates nor percentage-point differences.",
        nuance:
          "The 2026 Nature Medicine study harmonized 902 heterogeneous data sources and modeled pain reports by anatomical site, with trajectories standardized to a past-month recall period. The range of female-to-male prevalence ratios describes pooled model results, not every country, age or individual. Self-report is not a chronic-pain diagnosis, pain-intensity comparison or causal test. Most age profiles compare different people rather than following the same individuals for decades, and the 1990–2025 data do not establish a recent time trend. Statistical female/male categories from contributing surveys were used; chromosomes were not measured.",
        sourcePopulation:
          "Population measured by the source: 6,125,459 participants aged 5 to over 100 years in 902 population-based sources from 118 countries and territories, surveyed between 1990 and 2025 and classified as female or male in the contributing data. Chromosomes were not measured.",
        tags: ["health", "self-reported pain", "prevalence", "women and men", "international surveys"],
      },
    },
    confidence: "forte",
    lastChecked: "6 octobre 2026",
    nuance:
      "L'étude Nature Medicine publiée le 5 octobre 2026 harmonise 902 sources hétérogènes et modélise les déclarations de douleur par site anatomique, avec des trajectoires standardisées sur une période de rappel d'un mois. La plage de rapports de prévalence femmes/hommes décrit les résultats groupés du modèle, pas chaque pays, âge ou personne. Une douleur déclarée n'est ni un diagnostic de douleur chronique, ni une comparaison d'intensité, ni un test de causalité. Les profils d'âge comparent surtout des personnes différentes, et les données 1990-2025 n'établissent pas une tendance annuelle récente. Les catégories statistiques féminines et masculines viennent des enquêtes ; les chromosomes ne sont pas mesurés.",
  },
  {
    id: "hommes-consommation-alcool-mensuelle-ue-2025",
    side: "hommes",
    domain: "Santé",
    title: "Alcool : consommation au moins mensuelle plus fréquente chez les hommes dans l'UE",
    metric: "56,5 % vs 35,9 %",
    summary:
      "Dans l'Union européenne en 2025, 56,5 % des hommes et 35,9 % des femmes de 16 ans ou plus déclaraient avoir consommé de l'alcool au moins une fois par mois, selon Eurostat. L'écart est de 20,6 points. Il mesure une fréquence déclarée, pas le volume d'alcool bu ni les dommages sanitaires.",
    tags: ["santé", "alcool", "consommation déclarée", "Union européenne", "EU-SILC"],
    source: {
      label: "5% of Europeans consumed alcohol daily in 2025",
      publisher: "Eurostat",
      url: "https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20260928-1",
      date: "28 septembre 2026, données 2025",
    },
    additionalSources: [
      {
        label: "Key figures on European living conditions – 2026 edition, p. 55",
        publisher: "Eurostat",
        url: "https://ec.europa.eu/eurostat/documents/15216629/24279737/KS-01-26-036-EN-N.pdf",
        date: "17 septembre 2026, données 2025",
      },
      {
        label: "EU-SILC: Methodological guidelines with description of variables – 2025 Operation, PH180",
        publisher: "Eurostat",
        url: "https://ec.europa.eu/eurostat/documents/d/microdata/methodological-guidelines-2025-operation_updated",
        date: "édition 2025, p. 542-543",
      },
      {
        label: "Alcohol - WHO fact sheet on health risks and drinking patterns",
        publisher: "Organisation mondiale de la Santé",
        url: "https://www.who.int/news-room/fact-sheets/detail/alcohol",
        date: "28 juin 2024",
      },
    ],
    translations: {
      en: {
        title: "Monthly-or-more alcohol consumption is more common among men in the EU",
        summary:
          "In the European Union in 2025, 56.5% of men and 35.9% of women aged 16 or over reported drinking alcohol at least once a month, according to Eurostat. The difference is 20.6 percentage points. This measures reported frequency, not the amount consumed or alcohol-related harm.",
        nuance:
          "The figures come from the same 2025 EU-SILC health module and compare the proportion within each sex reporting alcohol consumption at least monthly over the preceding 12 months. The survey question records frequency regardless of beverage or quantity, and the results are self-reported. Eurostat's daily figure of 4.8% and its age-specific figures refer to both sexes combined; they cannot be split by sex or applied to older women and men from this summary. Frequency alone does not measure heavy drinking, dependence, attributable mortality or causation. These are statistical women/men categories, not chromosome measurements.",
        sourcePopulation:
          "Population measured by the source: people aged 16 or over living in households in the European Union, classified as men or women in the 2025 EU-SILC survey. Chromosomes were not measured.",
        tags: ["health", "alcohol", "self-reported consumption", "European Union", "EU-SILC"],
      },
    },
    confidence: "forte",
    lastChecked: "4 octobre 2026",
    nuance:
      "Les deux taux proviennent du même module santé EU-SILC 2025 et comparent, dans chaque sexe, les personnes déclarant une consommation au moins mensuelle durant les douze derniers mois. La question recueille la fréquence, quel que soit le type ou la quantité de boisson, et les réponses sont déclaratives. Le taux quotidien de 4,8 % et les chiffres par âge diffusés par Eurostat regroupent femmes et hommes : ils ne permettent pas de reconstituer des taux quotidiens sexués ni de transposer l'écart aux seniors. La fréquence seule ne mesure ni l'alcoolisation importante, ni la dépendance, ni la mortalité attribuable, ni une causalité.",
  },
  {
    id: "femmes-direction-primaire-france-2024",
    side: "femmes",
    domain: "Éducation",
    title: "Primaire : les femmes sont moins présentes dans la direction que dans l'enseignement",
    metric: "69 % vs 85 %",
    summary:
      "En France, selon l'OCDE, les femmes représentaient en 2024 69 % du personnel de direction de l'enseignement primaire et 85 % du personnel enseignant du même niveau, soit 16 points d'écart entre ces deux parts. Elles restent majoritaires dans les deux groupes. Ces proportions décrivent la composition des emplois, pas les chances individuelles d'obtenir une fonction de direction.",
    tags: ["éducation", "enseignement primaire", "direction d'école", "France", "personnel enseignant"],
    source: {
      label: "Education at a Glance 2026: France, section Teachers, learning environment and organisation of schools",
      publisher: "OCDE",
      url: "https://www.oecd.org/en/publications/2026/09/education-at-a-glance-2026-country-notes_4b77712b/france_3915c659.html",
      date: "29 septembre 2026, données 2024",
    },
    additionalSources: [
      {
        label: "Education at a Glance 2026, chapitre D5, figure D5.3 et tableaux D5.1-D5.2",
        publisher: "OCDE",
        url: "https://www.oecd.org/en/publications/education-at-a-glance-2026_b4968bbc-en/full-report/what-are-the-main-characteristics-of-the-teaching-workforce-across-levels-of-education_b9d4aee7.html",
        date: "29 septembre 2026, données 2024",
      },
      {
        label: "Panorama statistique des personnels de l'enseignement scolaire 2024-2025, figures 4.25 et 4.27",
        publisher: "DEPP, ministère de l'Éducation nationale",
        url: "https://www.education.gouv.fr/sites/default/files/2025-10/panorama-statistique-des-personnels-de-l-enseignement-scolaire-2024-2025-442251.pdf",
        date: "octobre 2025, données de novembre 2024",
      },
    ],
    translations: {
      en: {
        title: "Primary education: women are less represented in management than in teaching",
        summary:
          "In France in 2024, women accounted for 69% of primary school management staff and 85% of primary teachers, according to the OECD, a 16-percentage-point difference between these shares. Women remained the majority in both groups. These figures describe workforce composition, not individual chances of obtaining a management role.",
        nuance:
          "The OECD indicator compares shares of women in two different occupational groups at the primary level, expressed as full-time equivalents, not promotion probabilities or a causal measure of discrimination. France's primary school heads remain teachers, unlike lower-secondary heads. A separate 2024 DEPP statistic covers headcounts in public primary schools and reports that 12% of female and 18% of male teachers or school directors performed school-director duties; it must not be merged with the OECD series. School size and teaching-release time also vary. The source uses statistical women/men categories, not chromosome measurements.",
        sourcePopulation:
          "Population measured by the source: primary-level teachers and school management staff in France in 2024, classified as women or men by the OECD; figures are in full-time equivalents. Chromosomes were not measured.",
        tags: ["education", "primary education", "school management", "France", "teachers"],
      },
    },
    confidence: "forte",
    lastChecked: "30 septembre 2026",
    nuance:
      "L'indicateur OCDE compare la part des femmes dans deux groupes professionnels distincts du primaire, en équivalents temps plein : il ne mesure ni une probabilité de promotion ni une cause de l'écart. En France, la direction d'école primaire reste une fonction exercée par un enseignant, contrairement au corps de direction du secondaire. Une statistique distincte de la DEPP, en personnes et pour le seul premier degré public, indique qu'en 2024 12 % des enseignantes ou directrices et 18 % des enseignants ou directeurs exerçaient des fonctions de direction ; elle ne doit pas être fusionnée avec la série OCDE. La taille des écoles et les décharges d'enseignement varient également.",
  },
  {
    id: "femmes-etudes-superieures-sport-ue-2024",
    side: "femmes",
    domain: "Éducation",
    title: "Femmes moins nombreuses dans les études supérieures de sport de l'UE",
    metric: "83 451 vs 193 434",
    summary:
      "En 2024, Eurostat dénombre dans l'Union européenne 83 451 étudiantes et 193 434 étudiants inscrits dans le domaine du sport au niveau de l'enseignement supérieur. La comparaison porte sur les effectifs inscrits dans le même domaine, la même zone et la même année ; elle ne mesure ni la pratique sportive ni les chances individuelles d'accéder à ces études.",
    tags: ["éducation", "sport", "enseignement supérieur", "Union européenne", "orientation"],
    source: {
      label: "Étudiants inscrits dans l'enseignement supérieur par domaine, niveau et sexe (educ_uoe_enrt03)",
      publisher: "Eurostat",
      url: "https://ec.europa.eu/eurostat/databrowser/view/educ_uoe_enrt03/default/table?lang=en",
      date: "données 2024, consultées le 22 septembre 2026",
    },
    additionalSources: [
      {
        label: "How many Europeans are employed in sports?",
        publisher: "Eurostat",
        url: "https://ec.europa.eu/eurostat/en/web/products-eurostat-news/w/wdn-20260922-1",
        date: "22 septembre 2026",
      },
      {
        label: "Sports statistics – Infographic – 2026 edition",
        publisher: "Eurostat",
        url: "https://ec.europa.eu/eurostat/en/web/products-catalogues/w/ks-01-26-049",
        date: "septembre 2026",
      },
      {
        label: "Activité physique : pratiques et connaissance de la recommandation, Baromètre 2024, tableau 4",
        publisher: "Santé publique France",
        url: "https://inpes.santepubliquefrance.fr/sites/default/files/rdd/document/907050_spf00006351.pdf",
        date: "11 décembre 2025, données 2024",
      },
    ],
    translations: {
      en: {
        title: "Women are fewer in EU tertiary-level sports studies",
        summary:
          "In 2024, Eurostat counted 83,451 female and 193,434 male students enrolled in the sports field at tertiary level across the European Union. The comparison uses enrolment counts for the same field, area and year; it does not measure sports participation or individuals' chances of entering these programmes.",
        nuance:
          "These are enrolment counts, not population-adjusted rates or a measure of sports participation at any age. Eurostat's approximate ratio of two female students for every five male students was also reported for 2023, so the 2024 figure alone does not establish a new trend. The dataset flags these values as differing in definition; country-level comparability requires care. A separate French 2024 health survey reports similar leisure-time physical activity rates for women and men aged 60–79, with slightly higher point estimates for women; it does not measure gym attendance or people aged 80 and over. Sports employment in 2025 is another distinct indicator.",
        sourcePopulation:
          "Population measured by the source: students recorded as female or male in EU tertiary-level sports programmes (ISCED-F 1014, levels 5–8) in 2024. These are statistical sex categories; chromosomes are not measured.",
        tags: ["education", "sports", "tertiary education", "European Union", "study choices"],
      },
    },
    confidence: "forte",
    lastChecked: "23 septembre 2026",
    nuance:
      "Ce sont des effectifs inscrits, non des taux rapportés à la population ni une mesure de la pratique sportive à tout âge. Le rapport approximatif de deux étudiantes pour cinq étudiants était déjà signalé par Eurostat pour 2023 : les chiffres 2024 ne prouvent pas à eux seuls une nouvelle tendance. La série porte un indicateur de définition différente dans la base Eurostat, ce qui appelle de la prudence pour les comparaisons entre pays. Une enquête distincte de Santé publique France sur les loisirs en 2024 donne des taux proches chez les femmes et hommes de 60 à 79 ans, avec des estimations féminines légèrement supérieures ; elle ne mesure ni les salles de sport ni les 80 ans et plus. L'emploi sportif en 2025 est encore un autre indicateur.",
  },
  {
    id: "hommes-mesotheliome-pleural-incidence-france",
    side: "hommes",
    domain: "Santé",
    title: "Mésothéliome pleural : une incidence estimée plus élevée chez les hommes",
    metric: "2,23 vs 0,72 / 100 000",
    summary:
      "En France, Santé publique France estime pour 2018-2021 un taux annuel d'incidence du mésothéliome pleural standardisé sur l'âge de 2,23 pour 100 000 chez les hommes, contre 0,72 chez les femmes. Les estimations nationales proviennent du programme de surveillance couvrant une partie du territoire, rapproché des données nationales de mortalité.",
    tags: ["santé", "mésothéliome", "amiante", "cancer", "France"],
    source: {
      label: "Programme national de surveillance du mésothéliome pleural : 26 années de surveillance (1998-2023), tableau 11",
      publisher: "Santé publique France",
      url: "https://www.santepubliquefrance.fr/sites/default/files/cadic_files/documents/spf00006853.pdf",
      date: "21 septembre 2026, données 2018-2021",
    },
    additionalSources: [
      {
        label: "Présentation du rapport de surveillance du mésothéliome pleural 1998-2023",
        publisher: "Santé publique France",
        url: "https://www.santepubliquefrance.fr/maladies-liees-au-travail/maladies-a-caractere-professionnel/rapportsynthese/programme-national-de-surveillance-du-mesotheliome-pleural-pnsm-26-annees-de-surveillance-des",
        date: "21 septembre 2026",
      },
      {
        label: "Mésothéliomes : surveillance et données",
        publisher: "Santé publique France",
        url: "https://www.santepubliquefrance.fr/mesotheliomes/donnees",
        date: "4 mai 2026",
      },
    ],
    translations: {
      en: {
        title: "Estimated pleural mesothelioma incidence is higher among men",
        summary:
          "In France, Santé publique France estimates an age-standardised annual pleural mesothelioma incidence rate for 2018–2021 of 2.23 per 100,000 among men, compared with 0.72 among women. The national estimates combine surveillance from part of the country with national mortality data.",
        nuance:
          "These are estimated incidence rates, not the share of cases or a measure of current asbestos exposure. The 2018–2021 estimates use the same method for both sexes. Figures for 2022–2023 use hospitalisation data instead and should not be joined to this series without qualification. The surveillance area and small female case numbers limit precision.",
        sourcePopulation:
          "Population measured by the source: people classified as women or men in French pleural mesothelioma surveillance and national mortality statistics. The source does not measure chromosomes.",
        tags: ["health", "mesothelioma", "asbestos", "cancer", "France"],
      },
    },
    confidence: "forte",
    lastChecked: "21 septembre 2026",
    nuance:
      "Il s'agit de taux d'incidence estimés, non de la part des cas ni d'une mesure de l'exposition actuelle à l'amiante. Les chiffres 2018-2021 sont construits selon la même méthode pour les deux sexes ; ceux de 2022-2023 reposent sur les hospitalisations et ne doivent pas être raccordés sans précaution. La couverture partielle du programme de surveillance et les faibles effectifs féminins limitent la précision.",
  },
  {
    id: "hommes-contraintes-physiques-travail-france-2024",
    side: "hommes",
    domain: "Travail",
    title: "Contraintes physiques au travail plus fréquentes chez les hommes",
    metric: "+8 pts",
    summary:
      "En 2024, les hommes salariés déclarent plus souvent que les femmes être exposés à au moins trois contraintes physiques parmi les six retenues par la Dares. L'écart est de 8 points, contre 10 points en 2016. Le taux global est d'environ quatre salariés sur dix, mais il ne permet pas de reconstituer les deux taux sexués.",
    tags: ["travail", "contraintes physiques", "pénibilité", "France", "Dares"],
    source: {
      label: "Quelles évolutions des conditions de travail et des risques psychosociaux depuis 2016 ?",
      publisher: "Dares",
      url: "https://dares.travail-emploi.gouv.fr/publication/quelles-evolutions-des-conditions-de-travail-et-des-risques-psychosociaux-depuis-2016",
      date: "9 septembre 2026, données 2024",
    },
    additionalSources: [
      {
        label: "Métiers « de femmes », métiers « d'hommes » : en quoi les conditions de travail diffèrent-elles ?",
        publisher: "Insee / Dares",
        url: "https://www.insee.fr/fr/statistiques/6047793?sommaire=6047805",
        date: "mars 2022, données 2019",
      },
      {
        label: "Conditions de travail et mixité : quelles différences entre professions, et entre femmes et hommes ?",
        publisher: "Dares",
        url: "https://dares.travail-emploi.gouv.fr/publication/conditions-de-travail-et-mixite-quelles-differences-entre-professions-et-entre-femmes-et-hommes",
        date: "janvier 2023, données 2019",
      },
    ],
    translations: {
      en: {
        title: "Physical work constraints are more frequent among men",
        summary:
          "In 2024, male employees reported exposure to at least three of the six physical constraints selected by Dares more often than female employees. The gap was 8 percentage points, down from 10 points in 2016. The overall rate is about four employees in ten, but it cannot be used to reconstruct the two sex-specific rates.",
        nuance:
          "This indicator covers cumulative self-reported physical constraints, not every occupational risk. Occupation and task distributions explain part of the difference; other dimensions, especially several psychosocial risks, can show a different sex pattern.",
        sourcePopulation:
          "Population measured by the source: female and male employees in France surveyed about their working conditions in 2016 and 2024. The source uses statistical sex categories and does not measure chromosomes.",
        tags: ["work", "physical constraints", "occupational risk", "France", "Dares"],
      },
    },
    confidence: "forte",
    lastChecked: "14 septembre 2026",
    nuance:
      "Cet indicateur porte sur le cumul de contraintes physiques déclarées, pas sur l'ensemble des risques professionnels. La répartition des métiers et des tâches explique une partie de l'écart ; d'autres dimensions, notamment plusieurs risques psychosociaux, peuvent présenter une asymétrie différente.",
  },
  {
    id: "hommes-accidents-travail",
    side: "hommes",
    domain: "Travail",
    title: "Accidents du travail mortels : hommes majoritaires dans le champ Dares en France",
    metric: "719 H / 109 F",
    summary:
      "En 2024, la Dares, service statistique du ministère du Travail, compte 828 accidents du travail mortels en France hors Mayotte dans les régimes couverts : 719 concernent des hommes et 109 des femmes, soit environ 86,8 % d'hommes. La fréquence des accidents mortels est de 32,2 par milliard d'heures rémunérées chez les hommes contre 5,7 chez les femmes. Pour les accidents avec au moins un jour d'arrêt, les fréquences sont de 17,5 et 14,0 par million d'heures rémunérées.",
    tags: ["travail", "sécurité", "sociétal", "métiers dangereux"],
    source: {
      label: "Les accidents du travail — indicateurs par sexe et âge en 2023 et 2024",
      publisher: "Dares",
      url: "https://dares.travail-emploi.gouv.fr/donnees/les-accidents-du-travail",
      date: "21 octobre 2026 ; données 2024",
    },
    additionalSources: [
      {
        label: "Les accidents du travail de 2017 à 2024 — classeur, onglet TAB3",
        publisher: "Dares, Cnam, CCMSA et CNRACL",
        url: "https://dares.travail-emploi.gouv.fr/sites/default/files/9e9e2350d9dae2897f1ff1380ab2fd53/Dares_donnees-annuelles_accidents-du-travail_2017-2024.xlsx",
        date: "21 octobre 2026 ; consultation le 26 octobre 2026",
      },
    ],
    confidence: "forte",
    translations: {
      en: {
        title: "Fatal accidents at work: men account for most cases in the French Dares coverage",
        summary: "In 2024, Dares recorded 828 fatal accidents at work in France excluding Mayotte within the covered schemes: 719 involved men and 109 women, approximately 86.8% male. Fatal-accident frequencies were 32.2 per billion paid hours for men and 5.7 for women. Frequencies of accidents involving at least one day off were 17.5 and 14.0 per million paid hours respectively.",
        nuance: "Reviewed on 26 October 2026: the 2024 Dares table replaces the earlier ANACT figure, which covered a different period and scope. These are recognised accidents, not all occupational deaths. Paid hours approximate exposure time. Rates are not adjusted for occupation, sector or age and do not establish a biological or behavioural cause. For workers aged 60 and over, non-fatal-inclusive accident frequencies are 12.0 for men and 13.0 for women per million paid hours. Coverage: general and agricultural schemes and territorial/hospital civil servants covered by CNRACL; not the entire working population.",
        sourcePopulation: "Men and women in administrative accident records covering the general and agricultural schemes and territorial/hospital civil servants covered by CNRACL, France excluding Mayotte, 2024. Chromosomes are not measured.",
        tags: ["work", "safety", "fatal accidents", "paid hours"],
      },
    },
    lastChecked: "26 octobre 2026",
    nuance:
      "Revue du 26 octobre 2026 : le tableau Dares 2024 remplace l'ancien seuil Anact, d'une autre période et d'un autre champ. Il s'agit d'accidents reconnus, pas de tous les décès liés au travail. Les heures rémunérées approchent la durée d'exposition. Les fréquences ne sont ajustées ni au métier, ni au secteur, ni à l'âge et n'établissent aucune cause biologique ou comportementale. À 60 ans ou plus, la fréquence des accidents avec arrêt est de 12,0 chez les hommes contre 13,0 chez les femmes par million d'heures. Champ : régime général, Mutualité sociale agricole et agents territoriaux/hospitaliers couverts par la Caisse nationale de retraites des agents des collectivités locales (CNRACL), pas l'ensemble des personnes qui travaillent.",
  },
  {
    id: "hommes-suicide",
    side: "hommes",
    domain: "Santé",
    title: "Décès par suicide : surmortalité masculine en France et dans l'UE",
    metric: "75 % FR · 76,4 % UE",
    summary:
      "En 2023, 75 % des 8 848 décès par suicide recensés en France concernent des hommes. Dans l'Union européenne, Eurostat mesure une proportion proche de 76,4 %, avec un taux brut de 16,9 pour 100 000 hommes contre 5,0 pour 100 000 femmes.",
    tags: ["santé", "isolement", "sociétal", "prévention"],
    source: {
      label: "Prévention du suicide : le lien social comme rempart",
      publisher: "Ministère du Travail et des Solidarités",
      url: "https://solidarites.gouv.fr/prevention-du-suicide-le-lien-social-comme-rempart-contre-lisolement",
      date: "2026",
    },
    additionalSources: [
      {
        label: "Le suicide, trois fois plus fréquent chez les hommes, deux fois plus chez les plus modestes",
        publisher: "DREES",
        url: "https://drees.solidarites-sante.gouv.fr/sites/default/files/2026-02/ER1364_Suicide_0.pdf",
        date: "janvier 2026",
      },
      {
        label: "Deaths by suicide in the EU: a slight decline in 2023",
        publisher: "Eurostat",
        url: "https://ec.europa.eu/eurostat/en/web/products-eurostat-news/w/edn-20260909-1",
        date: "9 septembre 2026, données 2023",
      },
    ],
    translations: {
      en: {
        title: "Deaths by suicide: higher male mortality in France and the EU",
        summary:
          "In 2023, men accounted for 75% of the 8,848 deaths by suicide recorded in France. Across the European Union, Eurostat reports a similar share of 76.4%, with a crude death rate of 16.9 per 100,000 men versus 5.0 per 100,000 women.",
        nuance:
          "The French and EU figures concern deaths recorded from death certificates, not all suicidal thoughts or attempts. Eurostat's sex-specific rates are crude rates and should not be confused with the age-standardised rate for the total population. Differences by age, country, income and social situation remain substantial, so the gap cannot be attributed to a single cause.",
        sourcePopulation:
          "Population measured by the sources: women and men whose deaths were classified as suicide or intentional self-harm in France and EU Member States in 2023. The sources use women/men categories and do not measure chromosomes.",
        tags: ["health", "suicide", "mortality", "prevention", "France", "European Union"],
      },
    },
    confidence: "forte",
    lastChecked: "9 septembre 2026",
    nuance:
      "Les chiffres français et européens portent sur des décès classés à partir des certificats de décès, pas sur l'ensemble des pensées suicidaires ou tentatives. Les taux par sexe d'Eurostat sont des taux bruts et ne doivent pas être confondus avec le taux standardisé de la population totale. Les écarts restent importants selon l'âge, le pays, le niveau de vie et la situation sociale ; ils ne permettent pas d'attribuer la surmortalité masculine à une cause unique.",
  },
  {
    id: "hommes-esperance-vie",
    side: "hommes",
    domain: "Santé",
    title: "Espérance de vie plus courte pour les hommes en France",
    metric: "-5,6 ans",
    summary:
      "En 2025, l'Insee estime l'espérance de vie à la naissance à 80,3 ans pour les hommes contre 85,9 ans pour les femmes en France.",
    tags: ["santé", "mortalité", "sociétal"],
    source: {
      label: "Espérance de vie à divers âges",
      publisher: "Insee",
      url: "https://www.insee.fr/fr/statistiques/2416631",
      date: "13 janvier 2026",
    },
    additionalSources: [
      {
        label: "Grandes causes de mortalité et principales causes associées en France en 2024",
        publisher: "Santé publique France / Bulletin épidémiologique hebdomadaire",
        url: "https://beh.santepubliquefrance.fr/beh/2026/15/2026_15_1.html",
        date: "juillet 2026",
      },
      {
        label: "Associations of occupational and leisure-time physical activity with all-cause mortality: an individual participant data meta-analysis",
        publisher: "British Journal of Sports Medicine",
        url: "https://pubmed.ncbi.nlm.nih.gov/39255999/",
        date: "2024, 11 pays ; ne quantifie pas l'écart français",
      },
    ],
    translations: {
      en: {
        title: "Shorter life expectancy for men in France",
        summary:
          "In 2025, Insee estimated life expectancy at birth in France at 80.3 years for men and 85.9 years for women.",
        nuance:
          "This demographic gap does not identify a single cause. In 2024, the age-standardised mortality rate was 996.1 per 100,000 men and 613.8 per 100,000 women. An international observational meta-analysis suggests occupational and leisure-time physical activity have different associations with mortality, but it does not quantify how much physical work or retirement behaviour contributes to the French sex gap. The Insee figures do not track individual exercise or work histories.",
        sourcePopulation:
          "Population measured by the main source: people classified as women or men in French demographic and mortality statistics. Chromosomes are not measured.",
        tags: ["health", "mortality", "France", "life expectancy"],
      },
    },
    confidence: "forte",
    lastChecked: "23 septembre 2026",
    nuance:
      "Cet écart démographique n'identifie pas une cause unique. En 2024, le taux de mortalité standardisé atteint 996,1 pour 100 000 hommes contre 613,8 femmes, et 19,2 % des décès masculins surviennent avant 65 ans contre 10,2 % des décès féminins. Une méta-analyse internationale observationnelle distingue les associations de l'activité physique professionnelle et de loisirs avec la mortalité, mais ne quantifie pas la contribution du travail physique ni des comportements à la retraite à l'écart français. Les chiffres de l'Insee ne suivent pas les parcours individuels de travail et d'activité.",
  },
  {
    "id": "hommes-mal-etre-recours-professionnel",
    "side": "hommes",
    "domain": "Santé",
    "title": "Hommes moins nombreux à parler de leur mal-être à un professionnel",
    "metric": "25 % H / 32 % F",
    "summary": "Parmi les 2 919 personnes ayant déclaré un mal-être ou des difficultés psychologiques dans CoviPrev 2022–2023, 25 % des hommes et 32 % des femmes disent en avoir parlé à un professionnel (18 % contre 34 % après 65 ans). Dans une autre enquête, le Baromètre 2024, 53,9 % des hommes et 37,9 % des femmes repérés avec un épisode dépressif déclarent n’avoir eu aucun recours thérapeutique pendant les douze derniers mois.",
    "tags": [
      "santé mentale",
      "recours aux soins",
      "prévention",
      "France",
      "dépression"
    ],
    "source": {
      "label": "Parler de son mal-être ou de ses difficultés psychologiques — CoviPrev mai 2022-septembre 2023",
      "publisher": "Santé publique France / Bulletin épidémiologique hebdomadaire",
      "url": "https://beh.santepubliquefrance.fr/beh/2026/8/2026_8_1.html",
      "date": "24 mars 2026"
    },
    "additionalSources": [
      {
        "label": "Épisodes dépressifs : prévalence et recours aux soins — Baromètre 2024, tableaux 1 et 2, méthode page 2",
        "publisher": "Santé publique France",
        "url": "https://www.santepubliquefrance.fr/sites/default/files/cadic_files/documents/spf00006265.pdf",
        "date": "décembre 2025 ; données 2024"
      },
      {
        "label": "Prévalence des épisodes dépressifs en France chez les 18-85 ans — limites du repérage par questionnaire",
        "publisher": "Santé publique France / Bulletin épidémiologique hebdomadaire",
        "url": "https://beh.santepubliquefrance.fr/beh/2023/2/2023_2_1.html",
        "date": "14 février 2023 ; méthode du Baromètre 2021, pas chiffres 2024"
      }
    ],
    "confidence": "forte",
    "lastChecked": "6 novembre 2026",
    "nuance": "Revue du 6 novembre 2026 : résultats et limites CoviPrev revérifiés ; ajout du tableau 2 du Baromètre 2024. CoviPrev repose sur des quotas au sein d’un panel internet et mesure une parole déclarée, pas un diagnostic ni une prise en charge. Les jeunes hommes de 18–24 ans y déclarent avoir parlé à quelqu’un aussi souvent que les jeunes femmes. Le second indicateur porte uniquement sur les adultes de 18–79 ans repérés avec un épisode dépressif en 2024 : aucun professionnel consulté, aucune psychothérapie et aucun médicament déclaré sur l’année (y compris somnifères ou tranquillisants). Ces définitions et échantillons diffèrent ; leurs pourcentages ne se comparent pas comme une évolution. Le contrôle émotionnel et les normes d’autonomie sont des mécanismes possibles discutés par les chercheurs, sans cause unique démontrée. Un moindre recours aux soins ne mesure pas la sous-déclaration des symptômes à une enquête : aucun taux de dépression masculine corrigé ne peut en être déduit.",
    "translations": {
      "en": {
        "title": "Men are less likely to discuss psychological distress with a professional",
        "summary": "Among 2,919 CoviPrev 2022–2023 respondents reporting psychological distress or difficulties, 25% of men and 32% of women said they had discussed it with a professional (18% versus 34% after age 65). In a separate survey, the 2024 Health Barometer, 53.9% of men and 37.9% of women identified with a depressive episode reported no therapeutic use during the preceding twelve months.",
        "nuance": "Reviewed on 6 November 2026: CoviPrev findings and limitations rechecked; Table 2 of the 2024 Barometer added. CoviPrev used quotas within an internet panel and measures reported conversations, not diagnoses or completed care. Men aged 18–24 reported speaking to someone as often as women of that age. The second indicator covers only adults aged 18–79 identified with a depressive episode in 2024: no professional consultation, psychotherapy or reported medication use during the year, including sleeping pills or tranquillizers. Definitions and samples differ; the percentages cannot be treated as a time trend. Emotional-control and self-reliance norms are possible mechanisms discussed by researchers, not one established cause. Lower treatment use does not quantify symptom underreporting in a survey and provides no corrected male depression rate.",
        "sourcePopulation": "CoviPrev waves 34–37: people in France reporting psychological distress or difficulties during the previous twelve months. Separately, the 2024 Health Barometer: adults aged 18–79 identified with a depressive episode in mainland France, Guadeloupe, Martinique, French Guiana and Réunion, excluding Mayotte; 5,559 usable responses for no therapeutic use. Women/men are source categories; chromosomes are not measured.",
        "tags": [
          "mental health",
          "healthcare use",
          "prevention",
          "France",
          "depression"
        ]
      }
    }
  },
  {
    id: "hommes-pensions-alimentaires",
    side: "hommes",
    domain: "Justice",
    title: "Dans les décisions étudiées en 2012, le père était débiteur dans 97 % des pensions fixées",
    metric: "97 %",
    summary:
      "Dans les décisions rendues en 2012 et étudiées par le ministère de la Justice, lorsqu'une contribution à l'entretien et à l'éducation de l'enfant était fixée, le père en était le débiteur dans 97 % des cas.",
    tags: ["justice", "famille", "juridique", "séparation"],
    source: {
      label:
        "Une pension alimentaire fixée par les juges pour deux tiers des enfants de parents séparés",
      publisher: "Ministère de la Justice",
      url: "https://www.justice.gouv.fr/documentation/etudes-et-statistiques/pension-alimentaire-fixee-juges-deux-tiers-enfants-parents-separes",
      date: "2013",
    },
    confidence: "moyenne",
    lastChecked: "11 août 2026",
    nuance:
      "Cette donnée est historique et reflète notamment le fait que les enfants résidaient plus souvent principalement chez leur mère. Elle ne démontre pas à elle seule un biais judiciaire et ne permet pas d'affirmer que l'homme paie toujours après une séparation.",
  },
  {
    id: "hommes-residence-alternee",
    side: "hommes",
    domain: "Famille",
    title: "En 2023, 14 % des enfants de parents séparés vivent à temps égal chez chacun",
    metric: "14 %",
    summary:
      "L'Insee indique qu'en 2023, 14 % des enfants dont les parents sont séparés partagent leur temps à égalité entre les deux domiciles. La majorité vit principalement avec un seul parent, le plus souvent la mère.",
    tags: ["famille", "coparentalité", "sociétal", "juridique"],
    source: {
      label: "En 2023, trois enfants sur dix vivent avec un seul de leurs parents",
      publisher: "Insee",
      url: "https://www.insee.fr/fr/statistiques/8310621",
      date: "janvier 2025",
    },
    confidence: "forte",
    lastChecked: "11 août 2026",
    nuance:
      "La résidence dépend de l'âge de l'enfant, du logement, des demandes parentales, des revenus et des décisions judiciaires. Le chiffre ne suffit pas à isoler un biais du juge.",
  },
  {
    id: "hommes-femme-principale-pourvoyeuse-satisfaction",
    side: "hommes",
    domain: "Famille",
    title:
      "Dans neuf pays, satisfaction déclarée plus basse quand la femme assure seule le revenu",
    metric: "pénalité de bien-être",
    summary:
      "Dans une étude sur 9 pays européens, les femmes et les hommes déclarent en moyenne une satisfaction de vie plus basse quand la femme est la seule pourvoyeuse de revenus que lorsque le revenu principal vient de l'homme ou est partagé; la baisse est plus marquée chez les hommes, surtout quand l'homme est au chômage. Une étude britannique sur les couples mariés trouve aussi qu'une hausse du revenu relatif des hommes augmente leur satisfaction, alors qu'un effet équivalent n'apparaît pas chez les femmes.",
    tags: ["famille", "revenus", "couple", "satisfaction", "Europe", "Royaume-Uni"],
    source: {
      label:
        "The female-breadwinner well-being 'penalty': differences by men's (un)employment and country",
      publisher: "European Sociological Review / Oxford Academic",
      url: "https://academic.oup.com/esr/article/40/2/293/7190495",
      date: "2024",
    },
    additionalSources: [
      {
        label:
          "The Partner Pay Gap: Associations between Spouses' Relative Earnings and Life Satisfaction among Couples in the UK",
        publisher: "Work, Employment and Society / SAGE",
        url: "https://journals.sagepub.com/doi/10.1177/0950017020946657",
        date: "2021",
      },
      {
        label:
          "Are Female-Breadwinner Couples Always Less Stable? Evidence from French Administrative Data",
        publisher: "European Journal of Population / Springer",
        url: "https://link.springer.com/article/10.1007/s10680-024-09705-7",
        date: "2024",
      },
      {
        label: "Unlucky at work, unlucky in love: job loss and marital stability",
        publisher: "Review of Economics of the Household / Springer",
        url: "https://link.springer.com/article/10.1007/s11150-020-09506-x",
        date: "2021",
      },
    ],
    translations: {
      en: {
        title:
          "When the woman is the sole earner, the drop in life satisfaction is steeper for men",
        summary:
          "In a study covering nine European countries, women and men on average report lower life satisfaction when the woman is the sole breadwinner than when the main income comes from the man or is shared; the decline is steeper for men, especially when the man is unemployed. A UK study of married couples also finds that increases in men's relative earnings raise their life satisfaction, while no equivalent effect appears for women.",
        nuance:
          "These studies measure self-reported life satisfaction and statistical associations in heterosexual couples. They do not prove that every man feels emasculated or that a woman earning more mechanically causes separation. A 2024 French administrative study does find a higher risk of union dissolution in female-breadwinner couples, while also showing that near-equal earnings can be the most stable arrangement for some younger cohabiting or civil-union couples.",
        sourcePopulation:
          "Population measured by the sources: people in heterosexual couples surveyed in nine European countries in the European Social Survey (2004-2018), married co-resident couples in the UK Household Longitudinal Study, and couples observed in French administrative data for union dissolution. The sources use women/men categories and do not measure chromosomes.",
        tags: ["family", "income", "couples", "life satisfaction", "Europe", "United Kingdom"],
      },
    },
    confidence: "moyenne",
    lastChecked: "25 juin 2026",
    nuance:
      "Ces travaux mesurent une satisfaction déclarée et des associations statistiques dans des couples hétérosexuels; ils ne prouvent ni qu'un homme se sente individuellement « émasculé », ni qu'une femme qui gagne plus entraîne mécaniquement une rupture. L'étude française de 2024 trouve bien un risque de dissolution plus élevé dans les couples où la femme gagne davantage, mais elle montre aussi que des revenus proches peuvent être la configuration la plus stable chez certains couples plus jeunes en cohabitation ou en PACS.",
  },
  {
    id: "hommes-filiation-paternite-test-adn-judiciaire",
    side: "hommes",
    domain: "Justice",
    title: "Paternité biologique vérifiable seulement par une procédure judiciaire",
    metric: "1 an / 15 000 €",
    summary:
      "En France, un test de paternité est autorisé uniquement dans un cadre judiciaire; le réaliser hors de ce cadre est puni d'un an d'emprisonnement et de 15 000 € d'amende. La reconnaissance d'un enfant ne suppose pas de preuve biologique préalable, l'officier d'état civil n'effectue pas de vérification, et la fraude à la paternité n'est pas un délit autonome: le mensonge sur l'identité du père expose surtout à une contestation civile, sauf fraude qualifiée à la loi. La découverte d'une paternité attribuée à tort peut avoir un impact psychologique considérable sur l'homme qui s'est cru père.",
    tags: ["justice", "famille", "paternité", "filiation", "test ADN", "préjudice psychologique"],
    source: {
      label: "Dans quel cadre peut-on effectuer un test de paternité ?",
      publisher: "Service-Public.fr / DILA",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F14042",
      date: "30 janvier 2025",
    },
    additionalSources: [
      {
        label: "Peut-on reconnaître un enfant dont on n'est pas le père ?",
        publisher: "Service-Public.fr / DILA",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F10428",
        date: "5 août 2025",
      },
      {
        label: "Cour de cassation, chambre criminelle, 4 mars 2026, n° 25-83.095",
        publisher: "Cour de cassation",
        url: "https://www.courdecassation.fr/decision/69a7e390cdc6046d4773ed5f",
        date: "4 mars 2026",
      },
      {
        label: "Contestation de la filiation (paternité ou maternité)",
        publisher: "Service-Public.fr / DILA",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F940",
        date: "25 mars 2025",
      },
      {
        label: "Psychosocial consequences of disclosing misattributed paternity: a narrative review",
        publisher: "Journal of Family Issues / Monash University",
        url: "https://research.monash.edu/en/publications/psychosocial-consequences-of-disclosing-misattributed-paternity-a/",
        date: "2024",
      },
      {
        label: "Discovering Misattributed Paternity After DNA Testing and its Impact on Psychological Well-Being and Identity Formation",
        publisher: "American Journal of Qualitative Research",
        url: "https://www.ajqr.org/article/discovering-misattributed-paternity-after-dna-testing-and-its-impact-on-psychological-well-being-and-12611",
        date: "2022",
      },
    ],
    translations: {
      en: {
        title: "Biological paternity can only be verified through a court procedure",
        summary:
          "In France, a paternity test is legal only within a judicial framework; carrying one out outside that framework is punishable by one year in prison and a EUR 15,000 fine. Acknowledging a child does not require prior biological proof, the civil registrar does not verify it, and paternity fraud is not a standalone criminal offence: lying about the father's identity mainly exposes the situation to civil contestation, except in cases of qualified legal fraud. Discovering that paternity was wrongly attributed can have a major psychological impact on the man who believed he was the father.",
        nuance:
          "Saying that the woman faces no risk would be too absolute: organized fraud can lead to action by the public prosecutor, annulment of filiation, damages, or criminal penalties if it supports a qualified fraud. However, there is no general offence punishing the mere act of lying to a man about his biological paternity. The test must be ordered by a judge and the consent of the people concerned is still required; refusal is not an absolute veto, because the judge may interpret it as evidence of paternity or non-paternity. Available psychosocial studies point to a potentially strong impact of misattributed paternity, but the phenomenon remains less studied than other family disclosures.",
        sourcePopulation:
          "Population measured by the sources: people concerned by French proceedings on filiation, paternity contestation or paternity testing. The legal sources do not measure chromosomes.",
        tags: ["justice", "family", "paternity", "filiation", "DNA test", "psychological harm"],
      },
    },
    confidence: "forte",
    lastChecked: "11 août 2026",
    nuance:
      "Dire que la femme n'encourt aucun risque serait trop absolu: une fraude organisée peut entraîner opposition du procureur, annulation de la filiation, dommages et intérêts, ou sanctions pénales si elle sert une fraude qualifiée. En revanche, il n'existe pas de délit général sanctionnant le simple fait de mentir à un homme sur sa paternité biologique. Le test doit être ordonné par un juge et le consentement des personnes concernées reste nécessaire; un refus n'est pas un veto absolu, car le juge peut l'interpréter comme un indice de paternité ou de non-paternité. Les études psychosociales disponibles signalent un fort retentissement possible de la paternité attribuée à tort, mais le phénomène reste moins étudié que d'autres révélations familiales.",
  },
  {
    id: "hommes-panama-fraude-paternite-crime-2026",
    side: "hommes",
    domain: "Justice",
    title: "Panama crée un délit spécifique de fraude à la paternité",
    metric: "2 à 5 ans",
    summary:
      "Au Panama, la loi n° 535 publiée le 19 juin 2026 crée un délit autonome de fraude à la paternité. Le texte prévoit 2 à 5 ans d'emprisonnement et 100 à 500 jours-amende lorsqu'un homme est amené, par tromperie ou dissimulation délibérée, à reconnaître comme sien un enfant qui n'est pas biologiquement le sien et à en assumer les responsabilités juridiques, économiques et patrimoniales.",
    tags: ["justice", "famille", "paternité", "filiation", "Panama", "droit pénal"],
    source: {
      label:
        "Gaceta Oficial n° 30550 - Ley n° 535 que sanciona el fraude de paternidad en la República de Panamá",
      publisher: "Gaceta Oficial de Panamá",
      url: "https://www.gacetaoficial.gob.pa/storage/gacetas/2026/06/30550/GacetaNo_30550_20260619.pdf",
      date: "19 juin 2026",
    },
    additionalSources: [
      {
        label: "Tipificarán fraude de paternidad con aumento por agravantes",
        publisher: "Asamblea Nacional de Panamá",
        url: "https://asamblea.gob.pa/Noticias/Actualidad/TIPIFICARAN-FRAUDE-DE-PATERNIDAD-CON-AUMENTO-POR-AGRAVANTES--",
        date: "juin 2026",
      },
    ],
    translations: {
      en: {
        title: "Panama creates a specific criminal offence for paternity fraud",
        summary:
          "In Panama, Law No. 535 published on June 19, 2026 creates a standalone criminal offence of paternity fraud. The law provides for 2 to 5 years in prison and 100 to 500 day-fines when a man is led, through deception or deliberate concealment, to acknowledge as his own a child who is not biologically his and to assume the corresponding legal, economic, and patrimonial responsibilities.",
        nuance:
          "This card concerns Panamanian criminal law as enacted in June 2026; it does not describe French law or a universal rule. The offence targets a specific form of deception tied to legal acknowledgement of a child and assumed responsibilities. The law also provides aggravated penalties when the fraud lasts more than five years, concerns two or more minors, or produces repeated economic benefit.",
        sourcePopulation:
          "Population measured by the sources: people concerned by Panamanian paternity acknowledgement, filiation and criminal law rules. The legal sources do not measure chromosomes.",
        tags: ["justice", "family", "paternity", "filiation", "Panama", "criminal law"],
      },
    },
    confidence: "forte",
    lastChecked: "25 juin 2026",
    nuance:
      "Cette fiche décrit le droit pénal panaméen adopté en juin 2026; elle ne vaut ni pour la France ni pour tous les pays. Le texte vise une tromperie ou dissimulation délibérée conduisant un homme à reconnaître un enfant non biologique et à en assumer les conséquences juridiques et économiques. La peine peut être aggravée si la fraude dure plus de cinq ans, concerne au moins deux mineurs ou procure un bénéfice économique répété.",
  },
  {
    id: "hommes-sorties-precoces",
    side: "hommes",
    domain: "Éducation",
    title: "Garçons plus touchés par les sorties précoces du système scolaire",
    metric: "9,5 % vs 5,6 %",
    summary:
      "En 2023, les sorties précoces du système scolaire concernent 9,5 % des hommes de 18 à 24 ans contre 5,6 % des femmes en France.",
    tags: ["éducation", "sociétal", "jeunesse"],
    source: {
      label: "Sorties précoces du système scolaire",
      publisher: "Insee",
      url: "https://www.insee.fr/fr/statistiques/3281681?sommaire=3281778",
      date: "6 janvier 2025",
    },
    confidence: "forte",
    lastChecked: "15 juin 2026",
    nuance:
      "L'indicateur est fragile et l'Insee signale des précautions de comparaison. Il reste utile pour documenter un décrochage masculin relatif.",
  },
  {
    id: "hommes-bourses-stem-reservees-femmes",
    side: "hommes",
    domain: "Éducation",
    title: "Hommes exclus de certaines bourses STEM réservées aux femmes",
    metric: "15 000 €",
    summary:
      "Certains dispositifs d'aide scolaire ou professionnelle dans les STEM sont explicitement réservés aux femmes. Le programme STEM'Pulse indique par exemple que les profils éligibles sont des étudiantes STEM, entrepreneures ou femmes de plus de 45 ans en reconversion, avec une dotation étudiante pouvant atteindre 15 000 € au total.",
    tags: ["éducation", "bourses", "STEM", "orientation", "juridique"],
    source: {
      label: "FAQ - Bourse Fondation Siemens France - STEM'Pulse",
      publisher: "La Puissance du Lien / Fondation Siemens France",
      url: "https://www.lapuissancedulien.org/bourse-stem-pulse/faq",
      date: "2025-2026",
    },
    additionalSources: [
      {
        label: "Le Règlement - Bourse Fondation Siemens France - STEM'Pulse",
        publisher: "La Puissance du Lien / Fondation Siemens France",
        url: "https://www.lapuissancedulien.org/bourse-stem-pulse/le-reglement",
        date: "2025-2026",
      },
      {
        label: 'Bourses "Femmes en sciences"',
        publisher: "Fondation de l'Université d'Angers",
        url: "https://fondation.univ-angers.fr/fr/femmes-en-sciences-2/bourses-femmes-en-sciences.html",
        date: "consulté 2026",
      },
      {
        label: "Bourses sur critères sociaux : pour qui ?",
        publisher: "Étudiant.gouv",
        url: "https://www.etudiant.gouv.fr/fr/bourses-sur-criteres-sociaux-pour-qui-2980",
        date: "2026",
      },
      {
        label: "Les bourses sur critères sociaux (BCS)",
        publisher: "DREES",
        url: "https://drees.solidarites-sante.gouv.fr/sites/default/files/2025-12/MS2025%20-%20Fiche%2032%20-%20Les%20bourses%20sur%20crit%C3%A8res%20sociaux%20%28BCS%29.pdf",
        date: "2025",
      },
    ],
    confidence: "forte",
    lastChecked: "16 juin 2026",
    nuance:
      "Cette fiche ne vise pas les bourses publiques sur critères sociaux du Crous, dont les critères officiels sont l'âge, la formation, les ressources, la composition familiale et l'éloignement. L'asymétrie porte sur des programmes ciblés femmes, souvent justifiés comme action positive dans des filières où elles sont sous-représentées: un homme ayant un profil scolaire, social ou financier comparable peut alors être exclu du dispositif par son sexe.",
  },
  {
    id: "hommes-esperance-vie-monde",
    side: "hommes",
    domain: "Santé",
    title: "Espérance de vie masculine plus courte dans presque tous les pays",
    metric: "quasi tous pays",
    summary:
      "Our World in Data suit l'écart d'espérance de vie à la naissance entre femmes et hommes: les femmes vivent plus longtemps que les hommes dans la quasi-totalité des pays documentés.",
    tags: ["santé", "mortalité", "monde", "sociétal"],
    source: {
      label: "Difference in female and male life expectancy at birth",
      publisher: "Our World in Data",
      url: "https://ourworldindata.org/grapher/difference-in-female-and-male-life-expectancy-at-birth",
      date: "données actualisées",
    },
    confidence: "forte",
    lastChecked: "15 juin 2026",
    nuance:
      "L'écart reflète des facteurs biologiques, sociaux, professionnels et comportementaux. Il ne désigne pas une cause unique.",
  },
  {
    id: "hommes-suicide-monde",
    side: "hommes",
    domain: "Santé",
    title: "Hommes beaucoup plus exposés à la mort par suicide",
    metric: ">2x",
    summary:
      "L'OMS estime 727 000 décès par suicide en 2021. À l'échelle mondiale, les taux masculins sont plus de deux fois supérieurs aux taux féminins.",
    tags: ["santé", "suicide", "prévention", "monde"],
    source: {
      label: "Suicide worldwide in 2021: global health estimates",
      publisher: "Organisation mondiale de la Santé",
      url: "https://www.who.int/publications/i/item/9789240110069",
      date: "2021",
    },
    confidence: "forte",
    lastChecked: "15 juin 2026",
    nuance:
      "La prévention doit tenir compte du sexe mesuré par les sources sans réduire le suicide masculin à une seule explication culturelle ou individuelle.",
  },
  {
    "id": "hommes-victimes-homicide-monde",
    "side": "hommes",
    "domain": "Violences",
    "title": "Hommes majoritaires parmi les victimes d’homicide",
    "metric": "81 %",
    "summary": "Pour 2025, le rapport de l’Office des Nations unies contre la drogue et le crime (ONUDC) et d’ONU Femmes, publié en novembre 2026, estime que 81 % des victimes d’homicide intentionnel dans le monde sont des hommes ou des garçons, contre 19 % de femmes ou filles. Parmi les victimes de chaque sexe, 11 % des hommes et garçons ont été tués par un partenaire intime ou un membre de la famille, contre environ 60 % des femmes et filles.",
    "tags": [
      "violences",
      "sécurité",
      "homicide",
      "monde"
    ],
    "source": {
      "label": "Femicides in 2025: Global estimates of intimate partner/family member femicides — pages 7 et 13, méthode pages 20–22",
      "publisher": "ONUDC / ONU Femmes",
      "url": "https://www.unwomen.org/sites/default/files/2026-11/femicides-in-2025-global-estimates-of-intimate-partner-family-member-femicides-en.pdf",
      "date": "novembre 2026 ; estimations 2025"
    },
    "additionalSources": [
      {
        "label": "Femicides in 2024: global estimates of intimate partner/family member femicides — édition antérieure, données 2024",
        "publisher": "ONUDC / ONU Femmes",
        "url": "https://www.unwomen.org/sites/default/files/2025-11/femicides-in-2024-global-estimates-of-intimate-partner-family-member-femicides-en.pdf",
        "date": "novembre 2025 ; estimations 2024"
      }
    ],
    "confidence": "moyenne",
    "lastChecked": "26 novembre 2026",
    "nuance": "Actualisation du 26 novembre 2026 : édition Femicides in 2025, page 13, en remplacement des proportions de l’édition 2024. Les 81 % décrivent la répartition des victimes d’homicide, pas la part des hommes victimes dans la population. Les 11 % et 60 % ont pour dénominateur les victimes d’homicide de chaque sexe ; ils ne donnent ni le sexe des auteurs ni un risque individuel. Les estimations reposent sur des données nationales incomplètes complétées statistiquement : aucun effectif masculin n’est reconstruit à partir des pourcentages arrondis. Le changement de disponibilité des données interdit de lire le passage de 80 % à 81 % comme une hausse démontrée du risque masculin.",
    "translations": {
      "en": {
        "title": "Men remain the majority of intentional homicide victims",
        "summary": "For 2025, the UNODC–UN Women report published in November 2026 estimates that men and boys accounted for 81% of intentional homicide victims worldwide, compared with 19% for women and girls. Among homicide victims of each sex, 11% of men and boys were killed by an intimate partner or family member, compared with approximately 60% of women and girls.",
        "nuance": "Updated on 26 November 2026 using Femicides in 2025, page 13, replacing the 2024 edition’s proportions. The 81% is a share of homicide victims, not the proportion of men in the population who were killed. The 11% and 60% use homicide victims of each sex as their denominators; they do not describe perpetrators’ sex or individual risk. Incomplete national data are supplemented statistically. No male count is reconstructed from rounded percentages. Changes in data availability prevent interpreting the shift from 80% to 81% as demonstrated growth in male homicide risk.",
        "sourcePopulation": "Population measured by the source: men and boys, women and girls in UNODC–UN Women global estimates of intentional homicide for 2025. Statistical sex categories, without chromosome measurement.",
        "tags": [
          "violence",
          "security",
          "homicide",
          "world"
        ]
      }
    }
  },
  {
    id: "hommes-mortalite-travail-monde",
    side: "hommes",
    domain: "Travail",
    title: "Hommes davantage exposés à la mortalité liée au travail",
    metric: "51,4 vs 17,2",
    summary:
      "L'OIT estime près de 3 millions de décès liés au travail par an. La mortalité masculine atteint 51,4 pour 100 000 adultes en âge de travailler contre 17,2 chez les femmes.",
    tags: ["travail", "sécurité", "mortalité", "monde"],
    source: {
      label: "Nearly 3 million people die of work-related accidents and diseases",
      publisher: "Organisation internationale du Travail",
      url: "https://www.ilo.org/resource/news/nearly-3-million-people-die-work-related-accidents-and-diseases",
      date: "2023",
    },
    confidence: "forte",
    lastChecked: "15 juin 2026",
    nuance:
      "L'écart tient notamment à la répartition sexuée des métiers dangereux et à l'exposition aux risques professionnels.",
  },
  {
    id: "hommes-accidents-route-monde",
    side: "hommes",
    domain: "Santé",
    title: "Hommes beaucoup plus exposés à la mortalité routière",
    metric: "3x",
    summary:
      "L'OMS indique que les hommes sont typiquement trois fois plus susceptibles que les femmes de mourir dans un accident de la route.",
    tags: ["santé", "sécurité", "route", "mortalité"],
    source: {
      label: "Road traffic injuries",
      publisher: "Organisation mondiale de la Santé",
      url: "https://www.who.int/news-room/fact-sheets/detail/road-traffic-injuries",
      date: "2026",
    },
    confidence: "forte",
    lastChecked: "25 juin 2026",
    nuance:
      "Les comportements de conduite, les usages professionnels de la route et l'exposition kilométrique peuvent contribuer à l'écart.",
  },
  {
    id: "hommes-conscription",
    side: "hommes",
    domain: "Droits",
    title: "Service militaire obligatoire souvent ciblé sur les hommes",
    metric: "règles variables",
    summary:
      "En mars 2025, le Parlement européen recensait neuf États membres de l'Union européenne appliquant une conscription en temps de paix; la Suède était alors le seul de ces pays à l'appliquer aux deux sexes. Le Danemark a depuis instauré une conscription juridiquement identique pour les femmes et les hommes à partir de 2025-2026.",
    tags: ["droits", "conscription", "devoirs civiques", "international"],
    source: {
      label: "Conscription as an element in European Union preparedness",
      publisher: "Service de recherche du Parlement européen",
      url: "https://www.europarl.europa.eu/thinktank/en/document/EPRS_BRI(2025)769541",
      date: "19 mars 2025",
    },
    additionalSources: [
      {
        label: "Værnepligt for kvinder - Fuld ligestilling i værnepligten",
        publisher: "Défense danoise",
        url: "https://karriere.forsvaret.dk/vaernepligt/vaernepligt-for-kvinder/",
        date: "consulté le 11 août 2026",
      },
    ],
    confidence: "forte",
    lastChecked: "11 août 2026",
    nuance:
      "Les règles évoluent rapidement et diffèrent selon le pays, l'âge, les exemptions, la durée et les situations de guerre. Le chiffre de neuf décrit l'Union européenne en mars 2025; il ne constitue pas un total mondial actuel. Chaque situation nationale doit être datée et vérifiée.",
  },
  {
    id: "hommes-age-retraite-differencie-ocde",
    side: "hommes",
    domain: "Droits",
    title: "Âge normal de retraite encore plus élevé pour les hommes dans certains pays",
    metric: "64,7 vs 63,9 ans",
    summary:
      "Pour les personnes parties à la retraite en 2024, l'OCDE calcule un âge normal moyen de 64,7 ans pour les hommes contre 63,9 ans pour les femmes. Neuf pays de l'OCDE conservaient un âge normal inférieur pour les femmes, avec des écarts pouvant atteindre cinq ans.",
    tags: ["retraite", "droits", "obligations", "OCDE", "comparaison"],
    source: {
      label: "Current retirement ages - Pensions at a Glance 2025",
      publisher: "OCDE",
      url: "https://www.oecd.org/en/publications/pensions-at-a-glance-2025_e40274c1-en/full-report/current-retirement-ages_0f63b747.html",
      date: "2025",
    },
    additionalSources: [
      {
        label: "Gender pension gap - Pensions at a Glance 2025",
        publisher: "OCDE",
        url: "https://www.oecd.org/en/publications/pensions-at-a-glance-2025_e40274c1-en/full-report/gender-pension-gap_90ed13b5.html",
        date: "2025",
      },
    ],
    translations: {
      en: {
        title: "Normal retirement age remains higher for men in some countries",
        summary:
          "For people retiring in 2024, the OECD calculates an average normal retirement age of 64.7 for men and 63.9 for women. Nine OECD countries retained a lower normal age for women, with gaps of up to five years.",
        nuance:
          "The indicator measures the normal statutory age for a model career, not the average effective labour-market exit age. A lower age is a legal advantage in the timing of entitlement for women, but it can also shorten contribution careers and reduce women's monthly pensions. Both effects must remain visible.",
        sourcePopulation:
          "Population measured by the source: model careers of women and men retiring in 2024 under pension legislation in OECD countries. The source does not measure chromosomes.",
        tags: ["retirement", "rights", "obligations", "OECD", "comparison"],
      },
    },
    confidence: "forte",
    lastChecked: "11 août 2026",
    nuance:
      "L'indicateur mesure l'âge normal prévu pour une carrière-type, pas l'âge moyen de sortie effective du marché du travail. Un âge inférieur constitue un avantage juridique de calendrier pour les femmes, mais peut aussi raccourcir leur carrière contributive et réduire leur pension mensuelle. Les deux effets doivent rester visibles.",
  },
  {
    id: "hommes-population-carcerale-monde",
    side: "hommes",
    domain: "Justice",
    title: "Hommes très majoritaires dans la population carcérale mondiale",
    metric: "94 %",
    summary:
      "L'UNODC estime qu'en 2023 les hommes représentaient presque 94 % de la population carcérale mondiale.",
    tags: ["justice", "prison", "monde", "droits"],
    source: {
      label: "Global Prison Population and Trends: A Focus on Rehabilitation",
      publisher: "UNODC",
      url: "https://www.unodc.org/documents/data-and-analysis/prison/Prison_brief_2025.pdf",
      date: "2023",
    },
    confidence: "forte",
    lastChecked: "15 juin 2026",
    nuance:
      "Ce chiffre ne dit pas à lui seul si les écarts viennent des comportements, du contrôle pénal, des normes sociales ou des décisions judiciaires.",
  },
  {
    id: "hommes-decrochage-garcons-monde",
    side: "hommes",
    domain: "Éducation",
    title: "Garçons plus nombreux hors de l'école dans l'estimation mondiale récente",
    metric: "140 M vs 133 M",
    summary:
      "Le rapport GEM 2026 de l'UNESCO estime que 140 millions de garçons étaient hors de l'école dans le monde en 2024, contre 133 millions de filles. En France, l'édition 2026 de la DEPP mesure aussi des réussites plus faibles pour les garçons au brevet, au baccalauréat et à la sortie avec un master ou plus.",
    tags: ["éducation", "jeunesse", "monde", "décrochage"],
    source: {
      label: "Monitoring education in the SDGs — 2026 Global Education Monitoring Report",
      publisher: "UNESCO / GEM Report",
      url: "https://www.unesco.org/reports/gem-report/en/2026-monitoring-sdg4",
      date: "7 septembre 2026",
    },
    additionalSources: [
      {
        label: "What does the 2026 GEM Report say about access and equity in education?",
        publisher: "UNESCO / GEM Report",
        url: "https://www.unesco.org/gem-report/en/articles/what-does-2026-gem-report-say-about-access-and-equity-education",
        date: "7 septembre 2026",
      },
      {
        label: "Boys' disengagement from education",
        publisher: "UNESCO",
        url: "https://www.unesco.org/en/gender-equality/education/boys",
        date: "consulté le 7 septembre 2026",
      },
      {
        label: "Gender equality and education",
        publisher: "UNESCO",
        url: "https://www.unesco.org/en/gender-equality/education",
        date: "consulté 2026",
      },
      {
        label:
          "What you need to know about UNESCO's global report on boys' disengagement in education",
        publisher: "UNESCO",
        url: "https://www.unesco.org/en/articles/what-you-need-know-about-unescos-global-report-boys-disengagement-education",
        date: "2022",
      },
      {
        label: "Lifting barriers: boys' disengagement from education - Volume 1",
        publisher: "UNESCO",
        url: "https://www.unesco.org/en/articles/lifting-barriers-boys-disengagement-education-volume-1-scoping-study",
        date: "16 juin 2026",
      },
      {
        label: "Filles et garçons sur le chemin de l'égalité, édition 2026",
        publisher: "Ministère de l'Éducation nationale / DEPP",
        url: "https://www.education.gouv.fr/depp/filles-et-garcons-sur-le-chemin-de-l-egalite-de-l-ecole-l-enseignement-superieur-edition-2026-469418",
        date: "2026",
      },
    ],
    confidence: "forte",
    lastChecked: "7 septembre 2026",
    nuance:
      "Le total mondial additionne plusieurs âges scolaires et ne mesure pas le même indicateur que les sorties précoces européennes. Le rapport GEM 2026 souligne aussi que le sens de l'écart varie avec le contexte : dans les pays à faible revenu, 79 jeunes femmes achèvent le secondaire supérieur pour 100 jeunes hommes, contre 106 dans les pays à revenu élevé. En France, les filles obtiennent plus souvent le brevet (89 % contre 83 %), le baccalauréat dans une génération (85 % contre 75 %) et un master ou plus (29 % contre 22 %), tandis que les garçons conservent certains avantages en mathématiques et que les diplômés hommes d'un master occupent plus souvent un CDI dans la mesure publiée.",
  },
  {
    id: "hommes-sans-abrisme",
    side: "hommes",
    domain: "Revenus",
    title: "Hommes majoritaires dans 31 des 33 pays renseignés par l'OCDE",
    metric: "31 pays sur 33",
    summary:
      "Le tableau comparatif de l'OCDE indique que les femmes représentent une part plus faible que les hommes parmi les personnes sans domicile dans 31 des 33 pays disposant d'une ventilation femmes-hommes. Les notes pays 2026 illustrent une majorité masculine de 56 % en Australie, 62 % au Canada et 87 % au Mexique, avec des années et des périmètres différents.",
    tags: ["revenus", "logement", "précarité", "international", "OCDE"],
    source: {
      label: "HC3.1 Homeless population",
      publisher: "OECD Affordable Housing Database",
      url: "https://www.oecd.org/content/dam/oecd/en/data/datasets/affordable-housing-database/hc3-1-homeless-population.pdf",
      date: "2026",
    },
    additionalSources: [
      {
        label: "Data on homelessness and housing exclusion 2026: Australia",
        publisher: "OECD",
        url: "https://www.oecd.org/en/publications/data-on-homelessness-and-housing-exclusion-2026_bd70370a-en/australia_e420871c-en.html",
        date: "10 septembre 2026",
      },
      {
        label: "Data on homelessness and housing exclusion 2026: Canada",
        publisher: "OECD",
        url: "https://www.oecd.org/en/publications/data-on-homelessness-and-housing-exclusion-2026_bd70370a-en/canada_6c4ddb2f-en.html",
        date: "10 septembre 2026",
      },
      {
        label: "Data on homelessness and housing exclusion 2026: Mexico",
        publisher: "OECD",
        url: "https://www.oecd.org/en/publications/data-on-homelessness-and-housing-exclusion-2026_bd70370a-en/mexico_cc3b4a18-en.html",
        date: "10 septembre 2026",
      },
      {
        label: "Data on homelessness and housing exclusion 2026: France",
        publisher: "OECD",
        url: "https://www.oecd.org/en/publications/data-on-homelessness-and-housing-exclusion-2026_bd70370a-en/france_7e04f2ea-en.html",
        date: "10 septembre 2026",
      },
    ],
    translations: {
      en: {
        title: "Men are the majority in 31 of 33 countries reported by the OECD",
        summary:
          "The OECD comparison shows that women account for a smaller share than men among people experiencing homelessness in 31 of the 33 countries with a women-men breakdown. The 2026 country notes illustrate male majorities of 56% in Australia, 62% in Canada and 87% in Mexico, based on different years and scopes.",
        nuance:
          "National definitions and methods differ sharply. Mexico counts only people sleeping in public spaces, while Australia uses a much broader definition. Canada's 62% figure comes from the 2024 subgroup table, whereas its 2025 headline estimate covers 75 communities. Women experiencing hidden homelessness may be undercounted. France's 2026 note provides no sex-disaggregated subgroup table, so no women-men split can be inferred from its total.",
        sourcePopulation:
          "Population measured by the sources: people recorded as experiencing homelessness under national definitions and classified as men or women in the relevant national statistics. The sources do not measure chromosomes.",
        tags: ["income", "housing", "precarity", "international", "OECD"],
      },
    },
    confidence: "forte",
    lastChecked: "10 septembre 2026",
    nuance:
      "Les définitions et méthodes nationales varient fortement. Le Mexique ne compte que les personnes dormant dans l'espace public, tandis que l'Australie retient un champ beaucoup plus large. Le taux canadien de 62 % provient du tableau de sous-groupes 2024, alors que l'estimation globale 2025 couvre 75 communautés. Le sans-abrisme caché des femmes peut être sous-compté. La note France 2026 ne fournit aucune ventilation par sexe, donc aucun partage femmes-hommes ne peut être déduit de son total.",
  },
  {
    id: "hommes-violences-physiques-hors-famille-france-2025",
    side: "hommes",
    domain: "Violences",
    title: "Violences enregistrées : hommes majoritaires hors famille, femmes dans la famille",
    metric: "68 % H / 73 % F",
    summary:
      "En 2025, les hommes représentent 68 % des victimes enregistrées de violences physiques commises hors du cadre familial. Dans le cadre familial, les femmes représentent au contraire 73 % des victimes; elles constituent aussi 85 % des victimes enregistrées de violences sexuelles, quel que soit le contexte.",
    tags: ["hommes", "femmes", "violences physiques", "famille", "France", "comparaison"],
    source: {
      label: "Victimes de violences physiques et sexuelles enregistrées en 2025",
      publisher: "Ministère de l'Intérieur / SSMSI",
      url: "https://www.interieur.gouv.fr/fr/Interstats/Infractions-et-sentiment-d-insecurite/Violences-physiques-ou-sexuelles/Conjugales/Victimes-de-violences-physiques-et-sexuelles-enregistrees-en-hausse-en-2025-en-particulier-pour-les-violences-physiques-envers-les-mineurs",
      date: "27 février 2026",
    },
    translations: {
      en: {
        title: "Recorded violence: men are the majority outside families, women within families",
        summary:
          "In 2025, men accounted for 68% of recorded victims of physical violence outside the family setting. Within families, women instead accounted for 73% of victims; they also represented 85% of recorded sexual-violence victims across settings.",
        nuance:
          "These are victims recorded by the French police and gendarmerie, not an estimate of all victimisation. Reporting, recording and offence classification affect the counts. The result nevertheless shows why a single statement about who is most often a victim of violence is misleading without specifying the type and context.",
        sourcePopulation:
          "Population measured by the source: victims of physical and sexual offences recorded as crimes or offences by French police and gendarmerie in 2025. The source uses women/men categories and does not measure chromosomes.",
        tags: ["men", "women", "physical violence", "family", "France", "comparison"],
      },
    },
    confidence: "forte",
    lastChecked: "11 août 2026",
    nuance:
      "Il s'agit de victimes enregistrées par la police et la gendarmerie, pas d'une estimation de toute la victimation. Le dépôt de plainte, l'enregistrement et la qualification des faits influencent les volumes. Le résultat montre néanmoins pourquoi une affirmation générale sur le sexe le plus souvent victime de violences est trompeuse sans préciser le type et le contexte.",
  },
  {
    id: "hommes-violence-partenaire-etats-unis",
    side: "hommes",
    domain: "Violences",
    title: "Hommes victimes de violence par partenaire intime",
    metric: "1 sur 3",
    summary:
      "Le CDC indique qu'environ un homme sur trois aux États-Unis a subi au cours de sa vie une violence sexuelle de contact, une violence physique ou du stalking par partenaire intime.",
    tags: ["violences", "partenaire intime", "santé", "États-Unis"],
    source: {
      label: "Intimate partner violence, sexual violence, and stalking among men",
      publisher: "CDC",
      url: "https://www.cdc.gov/intimate-partner-violence/about/intimate-partner-violence-sexual-violence-and-stalking-among-men.html",
      date: "données de vie entière",
    },
    confidence: "forte",
    lastChecked: "15 juin 2026",
    nuance:
      "Reconnaître les victimes masculines améliore l'accès à l'aide sans minimiser la gravité et la fréquence des violences subies par les femmes.",
  },
  {
    "id": "hommes-violence-domestique-royaume-uni",
    "side": "hommes",
    "domain": "Violences",
    "title": "Violences domestiques en Angleterre et au pays de Galles : victimes des deux sexes",
    "metric": "7,6 % H / 11,5 % F",
    "summary": "L’Office for National Statistics (ONS), organisme public britannique de statistique, estime que 7,6 % des hommes et 11,5 % des femmes de 16 ans ou plus ont subi des violences domestiques au cours des douze derniers mois, dans l’enquête achevée en mars 2026 en Angleterre et au pays de Galles. Les effectifs publiés sont respectivement de 1,8 et 2,8 millions. Le champ inclut les partenaires, ex-partenaires et membres de la famille, ainsi que des violences non physiques.",
    "tags": [
      "femmes",
      "hommes",
      "violences",
      "violence domestique",
      "Angleterre",
      "pays de Galles",
      "sécurité"
    ],
    "source": {
      "label": "Domestic abuse victim characteristics — section 3 : taux et effectifs par sexe, enquête achevée en mars 2026",
      "publisher": "Office for National Statistics (ONS)",
      "url": "https://www.ons.gov.uk/peoplepopulationandcommunity/crimeandjustice/articles/domesticabusevictimcharacteristicsenglandandwales/yearendingmarch2026",
      "date": "25 novembre 2026 ; enquête achevée en mars 2026"
    },
    "additionalSources": [
      {
        "label": "Domestic abuse in England and Wales overview — résultats et limites des comparaisons",
        "publisher": "Office for National Statistics (ONS)",
        "url": "https://www.ons.gov.uk/peoplepopulationandcommunity/crimeandjustice/bulletins/domesticabuseinenglandandwalesoverview/november2026",
        "date": "25 novembre 2026"
      },
      {
        "label": "Domestic abuse prevalence and trends — évolution et définitions",
        "publisher": "Office for National Statistics (ONS)",
        "url": "https://www.ons.gov.uk/peoplepopulationandcommunity/crimeandjustice/articles/domesticabuseprevalenceandtrendsenglandandwales/yearendingmarch2026",
        "date": "25 novembre 2026"
      },
      {
        "label": "Domestic abuse QMI — population enquêtée, changements de questions et données sur les services",
        "publisher": "Office for National Statistics (ONS)",
        "url": "https://www.ons.gov.uk/peoplepopulationandcommunity/crimeandjustice/methodologies/domesticabuseqmi",
        "date": "25 novembre 2026"
      },
      {
        "label": "Redevelopment of domestic abuse statistics — nombres de comportements et de conséquences, distincts de leur gravité",
        "publisher": "Office for National Statistics (ONS)",
        "url": "https://www.ons.gov.uk/peoplepopulationandcommunity/crimeandjustice/articles/redevelopmentofdomesticabusestatistics/november2026",
        "date": "25 novembre 2026"
      },
      {
        "label": "Archive : Domestic abuse victim characteristics, enquête achevée en mars 2025",
        "publisher": "Office for National Statistics",
        "url": "https://www.ons.gov.uk/peoplepopulationandcommunity/crimeandjustice/articles/domesticabusevictimcharacteristicsenglandandwales/yearendingmarch2025",
        "date": "2025 ; millésime précédent"
      }
    ],
    "confidence": "forte",
    "lastChecked": "28 novembre 2026",
    "nuance": "Actualisation au bilan ONS du 25 novembre 2026. Déclarations dans un questionnaire rempli par la personne elle-même, auprès des ménages : ni plaintes ni recensement exhaustif. Les changements de questionnaire et de passation peuvent affecter l’ampleur de la hausse ; l’ONS estime néanmoins qu’elle comprend une évolution réelle. Les taux ne mesurent pas à eux seuls répétition et gravité. Aucun correctif de sous-déclaration par sexe n’est disponible ici. Le titre et les métadonnées sont limités à l’Angleterre et au pays de Galles ; pas d’extension à l’Écosse, à l’Irlande du Nord ou à la France.",
    "translations": {
      "en": {
        "title": "Domestic abuse in England and Wales: female and male victims",
        "summary": "The Office for National Statistics (ONS), the UK’s public statistics body, estimates that 7.6% of males and 11.5% of females aged 16 and over experienced domestic abuse in the last 12 months, in the survey ending March 2026 in England and Wales. The published counts are 1.8 million and 2.8 million respectively. The scope includes current partners, ex-partners and family members, as well as non-physical abuse.",
        "nuance": "Updated to the ONS release of 25 November 2026. Self-completion survey responses from households are neither police reports nor an exhaustive census. Changes to the questionnaire and its implementation may affect the scale of the increase; ONS nevertheless assesses that it includes real change. The rates alone do not measure repetition or severity. These results provide no correction for underreporting by sex. The title and metadata cover England and Wales only, with no extension to Scotland, Northern Ireland or France.",
        "sourcePopulation": "Population measured: females and males aged 16 and over, resident in households in England and Wales, completing the CSEW self-completion module in the year ending March 2026; experiences in the preceding 12 months. The source does not measure chromosomes.",
        "tags": [
          "women",
          "men",
          "domestic abuse",
          "England",
          "Wales",
          "survey"
        ]
      }
    }
  },
  {
    id: "hommes-violences-conjugales-aides-specialisees",
    side: "hommes",
    domain: "Violences",
    title: "Hommes victimes orientés vers des aides moins spécialisées",
    metric: "4,4 % aidés",
    summary:
      "En France, une réponse ministérielle de 2025 confirme que le 3919 - Violences Femmes Info est dédié aux femmes, tandis que les hommes victimes sont orientés vers des dispositifs généralistes comme le 116 006 ou le 3039. Au Royaume-Uni, ManKind Initiative indique que les hommes représentent 41 % des victimes annuelles de violences domestiques dans les données ONS 2024/25, mais 4,4 % des victimes accompagnées par les services locaux; l'association recense aussi 429 places de refuge ou d'hébergement sûr ouvertes aux hommes en septembre 2025, dont 130 réservées aux hommes.",
    tags: ["violences conjugales", "aide aux victimes", "France", "Royaume-Uni"],
    source: {
      label: "Ouverture du numéro 3919 aux hommes victimes de violences conjugales",
      publisher: "Assemblée nationale / Réponse ministérielle",
      url: "https://questions.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE5235",
      date: "2025",
    },
    additionalSources: [
      {
        label: "116 006 - Numéro d'aide aux victimes",
        publisher: "Service-Public.fr",
        url: "https://lannuaire.service-public.gouv.fr/centres-contact/R167",
        date: "2025",
      },
      {
        label: "Site d'aide aux hommes victimes de violences conjugales",
        publisher: "SOS Hommes Battus France",
        url: "https://soshommesbattus.org/",
        date: "consulté 2026",
      },
      {
        label: "Statistics on Male Victims of Domestic Abuse",
        publisher: "ManKind Initiative",
        url: "https://mankind.org.uk/statistics/statistics-on-male-victims-of-domestic-abuse/",
        date: "2025",
      },
    ],
    confidence: "moyenne",
    lastChecked: "11 août 2026",
    nuance:
      "Des lignes et places spécialisées pour hommes existent. La comparaison britannique provient toutefois d'une association et rapproche une enquête nationale de victimation d'un ensemble de services locaux: elle signale un écart d'accès documenté, sans constituer une mesure exhaustive de tous les dispositifs britanniques ni français.",
  },
  {
    id: "hommes-agressions-sexuelles-minimisees",
    side: "hommes",
    angle: "perception",
    domain: "Violences",
    title: "Hommes moins enclins à reconnaître certaines agressions sexuelles",
    metric: "48 % vs 60 %",
    summary:
      "Une enquête NSVRC/YouGov de 2017 indique que les hommes américains qualifient moins souvent que les femmes certaines conduites d'agression sexuelle: 48 % des hommes contre 60 % des femmes pour des remarques sexuelles non sollicitées, 67 % contre 79 % pour un rapport obtenu sous pression, et 56 % contre 72 % pour le voyeurisme. Des travaux sur les mythes du viol masculin montrent aussi que les hommes acceptent davantage ces mythes, surtout quand l'auteure est une femme.",
    tags: ["violences sexuelles", "consentement", "récit", "États-Unis"],
    source: {
      label: "New Data Reveals High Awareness Among U.S. Adults on What Constitutes Sexual Assault",
      publisher: "National Sexual Violence Resource Center / YouGov",
      url: "https://www.nsvrc.org/blog_post/new-data-reveals-high-awareness-among-us-adults-what-constitutes-sexual/",
      date: "2017",
    },
    additionalSources: [
      {
        label: "Acceptance of male rape myths among college men and women",
        publisher: "Sex Roles / Springer",
        url: "https://link.springer.com/article/10.1007/BF00290011",
        date: "1992",
      },
      {
        label: "Adult male victims of female-perpetrated sexual violence: Australian social media responses, myths and flipped expectations",
        publisher: "International Review of Victimology / SAGE",
        url: "https://journals.sagepub.com/doi/10.1177/02697580211048552",
        date: "2022",
      },
      {
        label: "Intimate partner violence, sexual violence, and stalking among men",
        publisher: "CDC",
        url: "https://www.cdc.gov/intimate-partner-violence/about/intimate-partner-violence-sexual-violence-and-stalking-among-men.html",
        date: "2024",
      },
      {
        label: "Understanding Male Socialization, Stigma, and Reactions to Sexual Violence",
        publisher: "National Sexual Violence Resource Center",
        url: "https://www.nsvrc.org/working-male-survivors-sexual-violence/understanding/",
        date: "consulté 2026",
      },
      {
        label: "Whom Would You Help? The Impact of Perpetrator and Victim Gender on Bystander Behavior During a Sexual Assault",
        publisher: "Violence Against Women / SAGE",
        url: "https://journals.sagepub.com/doi/10.1177/10778012241263104",
        date: "2024",
      },
      {
        label: "Violences sexuelles à l'encontre des hommes et des garçons",
        publisher: "Assemblée parlementaire du Conseil de l'Europe",
        url: "https://pace.coe.int/fr/files/34546/html",
        date: "14 septembre 2025",
      },
    ],
    confidence: "moyenne",
    lastChecked: "11 août 2026",
    nuance:
      "L'enquête NSVRC mesure la reconnaissance de catégories d'agression sexuelle aux États-Unis en 2017, pas l'acceptation d'un cas particulier. Le Conseil de l'Europe documente en 2025 la persistance de stéréotypes d'invulnérabilité masculine et de difficultés de reconnaissance. Ces sources ne mesurent ni toutes les victimes masculines ni la fréquence globale des auteures femmes.",
  },
  {
    id: "hommes-viol-force-penetration-2018",
    side: "hommes",
    domain: "Justice",
    title: "Qualification du viol élargie aux victimes forcées à pénétrer",
    metric: "2018",
    summary:
      "Jusqu'au 6 août 2018, l'article 222-23 du Code pénal définissait le viol comme un acte de pénétration sexuelle commis sur la personne d'autrui. La loi du 3 août 2018 a ajouté les actes commis sur la personne de l'auteur, couvrant explicitement les situations où une victime est contrainte de pénétrer l'agresseur, configuration qui peut concerner notamment des hommes victimes d'une femme.",
    tags: ["violences sexuelles", "viol", "droit pénal", "France", "hommes"],
    source: {
      label: "Code pénal - Article 222-23, version antérieure à la loi du 3 août 2018",
      publisher: "Légifrance",
      url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006417678/2002-01-01",
      date: "version en vigueur du 1er mars 1994 au 6 août 2018",
    },
    additionalSources: [
      {
        label: "LOI n° 2018-703 du 3 août 2018 renforçant la lutte contre les violences sexuelles et sexistes",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000037284450",
        date: "3 août 2018",
      },
      {
        label: "Code pénal - Article 222-23, version issue de la loi du 3 août 2018",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037289535/2018-08-06",
        date: "version en vigueur du 6 août 2018 au 23 avril 2021",
      },
      {
        label: "Code pénal - Article 222-23",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000052535571",
        date: "version en vigueur depuis le 8 novembre 2025",
      },
      {
        label: "LOI n° 2006-399 du 4 avril 2006 renforçant la prévention et la répression des violences au sein du couple ou commises contre les mineurs",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000000422042",
        date: "4 avril 2006",
      },
    ],
    translations: {
      en: {
        title: "Rape qualification extended to victims forced to penetrate",
        summary:
          "Until 6 August 2018, Article 222-23 of the French Criminal Code defined rape as sexual penetration committed on another person's body. The Law of 3 August 2018 added acts committed on the perpetrator's body, explicitly covering situations in which a victim is forced to penetrate the perpetrator, a configuration that can notably concern male victims of a woman.",
        nuance:
          "Update tracked on 25 June 2026: this entry documents a legal qualification, not the prevalence of these cases. Before 2018, such acts could still fall under other sexual offences depending on the facts, but the rape definition was narrower. Marital rape follows a separate legal history and should not be confused with the 2018 extension.",
        sourcePopulation:
          "Population measured by the sources: French criminal law texts and versions of Article 222-23. The sources do not measure chromosomes.",
        tags: ["sexual violence", "rape", "criminal law", "France", "men"],
      },
    },
    confidence: "forte",
    lastChecked: "25 juin 2026",
    nuance:
      "Suivi ajouté le 25 juin 2026: cette fiche documente une qualification juridique, pas la fréquence de ces situations. Avant 2018, ces faits pouvaient relever d'autres infractions sexuelles selon les circonstances, mais la définition du viol était plus étroite. Le viol conjugal relève d'une chronologie juridique distincte et ne doit pas être confondu avec l'extension de 2018.",
  },
  {
    id: "hommes-reconnaissance-viol-lois-europe",
    side: "hommes",
    domain: "Justice",
    title: "Certaines lois européennes ne reconnaissent pas pleinement les hommes comme victimes de viol",
    metric: "4 pays cités",
    summary:
      "Le rapport 2025 de l'Assemblée parlementaire du Conseil de l'Europe cite l'Albanie, l'Arménie, la Bulgarie et la République slovaque parmi les pays dont la définition du viol exclut certaines victimes masculines. Dans d'autres systèmes, comme en Irlande ou au Royaume-Uni, un homme peut être reconnu victime mais la définition principale du viol désigne uniquement un auteur masculin.",
    tags: ["viol", "violences sexuelles", "droit pénal", "hommes", "Europe"],
    source: {
      label: "Violences sexuelles à l'encontre des hommes et des garçons",
      publisher: "Assemblée parlementaire du Conseil de l'Europe",
      url: "https://pace.coe.int/fr/files/34546/html",
      date: "14 septembre 2025",
    },
    translations: {
      en: {
        title: "Some European laws do not fully recognise men as rape victims",
        summary:
          "A 2025 Parliamentary Assembly of the Council of Europe report cites Albania, Armenia, Bulgaria and the Slovak Republic among countries whose rape definitions exclude some male victims. In other systems, including Ireland and the United Kingdom, a man may be recognised as a victim while the principal rape offence defines only a male perpetrator.",
        nuance:
          "This is a dated legal comparison, not a prevalence estimate. Acts excluded from the legal label of rape may be prosecuted under another sexual offence, but different labels and penalties can still create unequal recognition. National laws can change, so each country must be checked again before future publication updates.",
        sourcePopulation:
          "Material measured by the source: criminal-law definitions and victim-recognition rules reviewed by the Council of Europe in 2025. The source does not measure chromosomes.",
        tags: ["rape", "sexual violence", "criminal law", "men", "Europe"],
      },
    },
    confidence: "forte",
    lastChecked: "11 août 2026",
    nuance:
      "Il s'agit d'une comparaison juridique datée, pas d'une estimation de prévalence. Des actes exclus de la qualification de viol peuvent relever d'une autre infraction sexuelle, mais la différence de qualification et de peine peut produire une reconnaissance inégale. Les lois nationales pouvant évoluer, chaque pays devra être revérifié lors des prochaines mises à jour.",
  },
  {
    "id": "hommes-mis-en-cause-violences-conjugales-france",
    "side": "hommes",
    "angle": "violence_exercée",
    "domain": "Violences",
    "title": "Hommes majoritaires parmi les mis en cause pour violences conjugales",
    "metric": "85 %",
    "summary": "En 2025, les hommes représentent 85 % des 217 857 enregistrements de mis en cause pour violences conjugales en France, soit environ 218 000. Un mis en cause est une personne entendue par la police ou la gendarmerie, avec des raisons plausibles de la soupçonner ; ce statut ne signifie pas une condamnation.",
    "tags": [
      "violences",
      "sécurité",
      "France",
      "conjugalité"
    ],
    "source": {
      "label": "Violences conjugales enregistrées en 2025 — figure 6 et méthode, Interstats Info rapide n° 69",
      "publisher": "Ministère de l’Intérieur / SSMSI",
      "url": "https://statistiques.interieur.gouv.fr/ssmsi/files/ssmsi/2026-11/IR69%20Violences%20conjugales.pdf",
      "date": "5 novembre 2026 ; données 2025"
    },
    "additionalSources": [
      {
        "label": "Publication du bilan des violences conjugales enregistrées en 2025",
        "publisher": "Ministère de l’Intérieur / SSMSI",
        "url": "https://statistiques.interieur.gouv.fr/ssmsi/publications/violences-conjugales-enregistrees-par-les-services-de-securite-nouvelle-hausse-de-5-en",
        "date": "5 novembre 2026"
      }
    ],
    "translations": {
      "en": {
        "title": "Men form the majority of recorded domestic violence suspects",
        "summary": "In 2025, men accounted for 85% of the 217,857 domestic violence suspect records in France, approximately 218,000. A recorded suspect has been interviewed by police or gendarmerie and there are plausible grounds for suspicion; this status does not mean a conviction.",
        "nuance": "Updated to the SSMSI report published on 5 November 2026, Figure 6 and Methodology Box 1. A person is counted for each different offence within a case, so the total is not a count of unique people. The series covers offences cleared up in 2025 and does not necessarily concern the same cases as victim records registered in 2025. The 85% describes these records, not the proportion of all men who perpetrate violence, nor an exhaustive count of perpetrators or convicted people.",
        "sourcePopulation": "Population measured by the source: people aged 15 and over recorded as domestic violence suspects in France for offences cleared up in 2025, after being interviewed by police or gendarmerie; counted per different offence within a case. The source does not measure chromosomes.",
        "tags": [
          "domestic violence",
          "suspects",
          "France",
          "recorded offences"
        ]
      }
    },
    "confidence": "forte",
    "lastChecked": "8 novembre 2026",
    "nuance": "Actualisation au bilan SSMSI publié le 5 novembre 2026 : figure 6 et encadré méthodologique 1. Chaque personne est comptée pour chaque infraction différente au sein de la procédure : le total ne dénombre pas des personnes uniques. La série porte sur les infractions élucidées en 2025 ; elle ne correspond pas nécessairement aux mêmes procédures que les victimes enregistrées en 2025. Les 85 % décrivent la composition de ces enregistrements, pas la proportion de tous les hommes qui commettent des violences, ni une mesure exhaustive des auteurs ou des condamnés."
  },
  {
    id: "hommes-agresseurs-declares-violences-sexuelles-femmes-france",
    side: "hommes",
    angle: "violence_exercée",
    domain: "Violences",
    title: "Hommes quasi exclusifs parmi les agresseurs déclarés par les femmes victimes de violences sexuelles",
    metric: "99 %",
    summary:
      "Selon l'enquête VRS 2024 du SSMSI, 277 000 femmes majeures ont déclaré avoir été victimes de viols, tentatives de viol ou agressions sexuelles en 2023. Parmi les femmes victimes ayant renseigné cette information, 99 % déclarent que le ou les agresseurs étaient exclusivement de sexe masculin.",
    tags: ["violences sexuelles", "viols", "France", "violence exercée par les hommes sur les femmes"],
    source: {
      label: "Les violences sexistes et sexuelles en France en 2024",
      publisher: "Arrêtons les violences / SSMSI",
      url: "https://arretonslesviolences.gouv.fr/sites/default/files/2025-11/Lettre-violences-sexistes-et-sexuelles-novembre-2025.pdf",
      date: "novembre 2025",
    },
    additionalSources: [
      {
        label: "Mettre fin au déni et à l'impunité face aux viols et agressions sexuelles",
        publisher: "Haut Conseil à l'Égalité",
        url: "https://www.haut-conseil-egalite.gouv.fr/rapport-mettre-fin-au-deni-et-limpunite-face-aux-viols-et-agressions-sexuelles",
        date: "2025",
      },
    ],
    translations: {
      en: {
        title:
          "Men are almost exclusive among perpetrators reported by women victims of sexual violence",
        summary:
          "According to the SSMSI 2024 VRS survey, 277,000 adult women reported having been victims of rape, attempted rape or sexual assault in 2023. Among women victims who provided this information, 99% reported that the perpetrator or perpetrators were exclusively male.",
        nuance:
          "The main figure comes from a victimization survey and is based on statements by victims who reported the sex of the perpetrator. It covers rape, attempted rape and sexual assault reported by adult women; it does not measure all acts actually committed nor the chromosomes of perpetrators.",
        sourcePopulation:
          "Population measured by the source: women victims of rape, attempted rape or sexual assault who reported the sex of the perpetrator or perpetrators in the SSMSI 2024 VRS survey. The source does not measure chromosomes.",
        tags: ["sexual violence", "rape", "France", "violence perpetrated by men against women"],
      },
    },
    confidence: "forte",
    lastChecked: "16 juin 2026",
    nuance:
      "La donnée principale vient d'une enquête de victimation et repose sur les déclarations des victimes ayant renseigné le sexe de l'agresseur. Elle porte sur les viols, tentatives de viol et agressions sexuelles déclarés par des femmes majeures; elle ne mesure pas tous les faits réellement commis ni les chromosomes des auteurs.",
  },
  {
    id: "hommes-part-auteurs-violences-sexuelles-perception",
    side: "hommes",
    angle: "perception",
    domain: "Violences",
    title: "Auteurs masculins majoritaires ne signifie pas hommes majoritairement auteurs",
    metric: "99 % ≠ 99 %",
    summary:
      "Dans l'enquête VRS 2024, 99 % des femmes victimes ayant renseigné le sexe du ou des agresseurs déclarent uniquement des hommes. Ce pourcentage décrit le sexe des auteurs déclarés dans ce sous-ensemble de victimations; il ne mesure pas la part de l'ensemble des hommes qui commettent un viol ou une agression sexuelle.",
    tags: ["hommes", "violences sexuelles", "statistiques", "récit", "perception", "France"],
    source: {
      label: "Les violences sexistes et sexuelles en France en 2024",
      publisher: "Arrêtons les violences / SSMSI",
      url: "https://arretonslesviolences.gouv.fr/sites/default/files/2025-11/Lettre-violences-sexistes-et-sexuelles-novembre-2025.pdf",
      date: "novembre 2025",
    },
    additionalSources: [
      {
        label: "Références Statistiques Justice 2025 - Les violences sexuelles",
        publisher: "Ministère de la Justice / SSER",
        url: "https://www.justice.gouv.fr/sites/default/files/2026-01/RSJ2025%20chapitre%2014.pdf",
        date: "données 2024, publication 2026",
      },
    ],
    translations: {
      en: {
        title: "A male majority among perpetrators does not mean that most men are perpetrators",
        summary:
          "In the 2024 VRS survey, 99% of women victims who reported the sex of the perpetrator or perpetrators named men only. This percentage describes the sex of reported perpetrators within that subset of victimisation reports; it does not measure the share of all men who commit rape or sexual assault.",
        nuance:
          "These are two different conditional probabilities: the share of men among perpetrators reported by women victims is not the share of perpetrators among all men. The survey does not count unique perpetrators and cannot show whether the same person committed several acts. Under-reporting and false reports create different uncertainties, but neither permits converting 99% into a prevalence rate for all men. Isora therefore does not publish the claimed 0.02% figure without a defined period, population, offence and validated numerator.",
        sourcePopulation:
          "Population measured by the main source: adult women reporting rape, attempted rape or sexual assault in the VRS survey who also reported the sex of the perpetrator or perpetrators. The source does not measure all men or chromosomes.",
        tags: ["men", "sexual violence", "statistics", "narrative", "perception", "France"],
      },
    },
    confidence: "forte",
    lastChecked: "11 août 2026",
    nuance:
      "Il s'agit de deux probabilités conditionnelles différentes: la part des hommes parmi les auteurs déclarés par des femmes victimes n'est pas la part des auteurs parmi tous les hommes. L'enquête ne dénombre pas des auteurs uniques et ne permet pas de savoir si une même personne a commis plusieurs faits. La sous-déclaration et les fausses déclarations créent des incertitudes différentes, mais aucune ne permet de convertir 99 % en taux de prévalence pour l'ensemble des hommes. Isora ne publie donc pas le chiffre de 0,02 % sans période, population, infraction et numérateur validés.",
  },
  {
    id: "hommes-sexisme-hostile-hce-2025",
    side: "hommes",
    angle: "perception",
    domain: "Droits",
    title: "Adhésion au sexisme hostile envers les femmes plus fréquente chez les hommes",
    metric: "23 % vs 12 %",
    summary:
      "Dans le baromètre HCE/Toluna Harris administré du 13 au 21 novembre 2025, l'analyse HCE-LAPSCO estime que 17 % des personnes de 15 ans et plus sont favorables au sexisme hostile. Cette adhésion concerne 23 % des hommes sondés et 12 % des femmes sondées, soit environ six millions d'hommes et trois millions et demi de femmes en France.",
    tags: ["sexisme", "stéréotypes", "France", "HCE", "opinion"],
    source: {
      label: "Note complète HCE-CNRS - Annexe Rapport Sexisme",
      publisher: "Haut Conseil à l'Égalité / LAPSCO-CNRS",
      url: "https://www.haut-conseil-egalite.gouv.fr/sites/hce/files/2026-03/Note%20comple%CC%80te%20HCE-CNRS%20Annexe%20Rapport%20Sexisme.pdf",
      date: "données novembre 2025, publication 2026",
    },
    additionalSources: [
      {
        label:
          "Rapport 2026 sur l'état des lieux du sexisme en France : la menace masculiniste — intitulé de la source, non repris par Isora",
        publisher: "Haut Conseil à l'Égalité",
        url: "https://www.haut-conseil-egalite.gouv.fr/rapport-2026-sur-letat-des-lieux-du-sexisme-en-france-la-menace-masculiniste",
        date: "21 janvier 2026",
      },
      {
        label: "Baromètre Sexisme - Vague 5",
        publisher: "Toluna Harris Interactive / DGCS / HCE",
        url: "https://www.haut-conseil-egalite.gouv.fr/sites/hce/files/2026-01/Rapport%20Toluna%20Harris%20-%20Barom%C3%A8tre%20sexisme%20Vague%205%20-%202025%20%28DGCS%20-%20HCE%29.pdf",
        date: "novembre 2025",
      },
      {
        label: "Baromètre Sexisme 2026 - données brutes",
        publisher: "data.gouv.fr / Haut Conseil à l'Égalité",
        url: "https://www.data.gouv.fr/datasets/barometre-sexisme-2026-1",
        date: "10 mars 2026",
      },
    ],
    translations: {
      en: {
        title: "Endorsement of hostile sexism toward women is more frequent among men",
        summary:
          "In the HCE/Toluna Harris survey conducted from 13 to 21 November 2025, the HCE-LAPSCO analysis estimates that 17% of people aged 15 and over are favourable to hostile sexism. This endorsement concerns 23% of surveyed men and 12% of surveyed women, corresponding to around six million men and three and a half million women in France.",
        nuance:
          "In this source, hostile sexism refers to negative, contemptuous or aggressive attitudes toward women. The indicator measures endorsement of opinion items in a representative survey; it does not measure hostile acts committed by each person, hostility toward men, anti-male statements by feminist actors, or parliamentary rhetoric. Women also endorse these items, but the measured level is higher among men. A symmetrical assessment of misandry or stigmatizing discourse toward all men would require other items and other sources. The HCE report title uses the French word masculiniste; Isora preserves that title for traceability but classifies the measured content as hostile sexism, not as masculinism in Isora's editorial sense.",
        sourcePopulation:
          "Population measured by the source: people aged 15 and over in France, with a men/women comparison in the November 2025 HCE/Toluna Harris survey. The source does not measure chromosomes.",
        tags: ["sexism", "stereotypes", "France", "HCE", "opinion"],
      },
    },
    confidence: "forte",
    lastChecked: "11 août 2026",
    nuance:
      "Dans cette source, le sexisme hostile désigne des attitudes négatives, méprisantes ou agressives envers les femmes. L'indicateur mesure l'accord avec des items d'opinion dans un échantillon représentatif; il ne mesure pas des actes hostiles commis par chaque personne, l'hostilité envers les hommes, les propos anti-hommes de certains acteurs féministes, ni la rhétorique parlementaire. Des femmes adhèrent aussi à ces items, mais le niveau mesuré est plus élevé chez les hommes. Une mesure symétrique de la misandrie ou des discours stigmatisant tous les hommes nécessiterait d'autres items et d'autres sources. Le titre du rapport HCE emploie le mot « masculiniste »; Isora conserve cet intitulé pour la traçabilité, mais classe ici le contenu mesuré comme sexisme hostile et non comme masculinisme au sens éditorial du site.",
  },
  {
    id: "hommes-femmes-sexisme-paternaliste-hce-2025",
    side: "hommes",
    angle: "perception",
    domain: "Droits",
    title: "Sexisme paternaliste mesuré chez les deux sexes, plus souvent chez les hommes",
    metric: "27 % vs 18 %",
    summary:
      "Dans le même baromètre HCE/Toluna Harris de novembre 2025, 23 % des personnes interrogées sont favorables au sexisme paternaliste. Il est mesuré chez 27 % des hommes sondés et 18 % des femmes sondées, soit environ 7,5 millions d'hommes et 5 millions de femmes en France.",
    tags: ["sexisme", "stéréotypes", "France", "HCE", "opinion"],
    source: {
      label: "Note complète HCE-CNRS - Annexe Rapport Sexisme",
      publisher: "Haut Conseil à l'Égalité / LAPSCO-CNRS",
      url: "https://www.haut-conseil-egalite.gouv.fr/sites/hce/files/2026-03/Note%20comple%CC%80te%20HCE-CNRS%20Annexe%20Rapport%20Sexisme.pdf",
      date: "données novembre 2025, publication 2026",
    },
    additionalSources: [
      {
        label:
          "Rapport 2026 sur l'état des lieux du sexisme en France : la menace masculiniste — intitulé de la source, non repris par Isora",
        publisher: "Haut Conseil à l'Égalité",
        url: "https://www.haut-conseil-egalite.gouv.fr/rapport-2026-sur-letat-des-lieux-du-sexisme-en-france-la-menace-masculiniste",
        date: "21 janvier 2026",
      },
      {
        label: "Baromètre Sexisme - Vague 5",
        publisher: "Toluna Harris Interactive / DGCS / HCE",
        url: "https://www.haut-conseil-egalite.gouv.fr/sites/hce/files/2026-01/Rapport%20Toluna%20Harris%20-%20Barom%C3%A8tre%20sexisme%20Vague%205%20-%202025%20%28DGCS%20-%20HCE%29.pdf",
        date: "novembre 2025",
      },
      {
        label: "Baromètre Sexisme 2026 - données brutes",
        publisher: "data.gouv.fr / Haut Conseil à l'Égalité",
        url: "https://www.data.gouv.fr/datasets/barometre-sexisme-2026-1",
        date: "10 mars 2026",
      },
    ],
    translations: {
      en: {
        title: "Paternalistic sexism is measured in both sexes, more often among men",
        summary:
          "In the same November 2025 HCE/Toluna Harris survey, 23% of respondents are favourable to paternalistic sexism. It is measured among 27% of surveyed men and 18% of surveyed women, corresponding to around 7.5 million men and 5 million women in France.",
        nuance:
          "This entry does not present paternalistic sexism as a property of one sex. It describes a frequency asymmetry in the survey: men are higher in proportion and in estimated volume, while a measurable share of women also endorse these norms. The source measures opinions, not individual behaviour or causality. The HCE report title uses the French word masculiniste; Isora preserves that title for traceability but classifies this entry as paternalistic sexism. Virilism or misogyny must be established separately from the content of each item.",
        sourcePopulation:
          "Population measured by the source: people aged 15 and over in France, with a men/women comparison in the November 2025 HCE/Toluna Harris survey. The source does not measure chromosomes.",
        tags: ["sexism", "stereotypes", "France", "HCE", "opinion"],
      },
    },
    confidence: "forte",
    lastChecked: "11 août 2026",
    nuance:
      "Cette fiche ne présente pas le sexisme paternaliste comme une caractéristique d'un sexe. Elle décrit une asymétrie de fréquence dans l'enquête: les hommes sont plus nombreux en proportion et en volume estimé, tandis qu'une part mesurable de femmes adhère aussi à ces normes. La source mesure des opinions, pas des comportements individuels ni une causalité. Le titre du rapport HCE emploie le mot « masculiniste »; Isora conserve cet intitulé pour la traçabilité, mais classe cette fiche comme sexisme paternaliste. Le virilisme ou la misogynie doivent être établis séparément à partir du contenu de chaque item.",
  },
  {
    id: "hommes-consentement-rapports-sexuels-hce-2025",
    side: "hommes",
    angle: "violence_exercée",
    domain: "Violences",
    title: "Consentement sexuel : écarts entre désapprobation et situations déclarées",
    metric: "26 % / 24 %",
    summary:
      "Le rapport HCE 2026, à partir du baromètre administré en novembre 2025, indique que 26 % des hommes déclarent avoir déjà douté du consentement de leur partenaire. Il relève aussi que 24 % des hommes considèrent normal qu'une femme accepte un rapport sexuel par devoir ou pour faire plaisir, 17 % qu'une femme peut être convaincue après avoir dit non, et 15 % qu'une femme agressée sexuellement peut être en partie responsable de sa situation.",
    tags: ["consentement", "violences sexuelles", "France", "HCE", "opinion"],
    source: {
      label: "Rapport 2026 sur l'état des lieux du sexisme en France",
      publisher: "Haut Conseil à l'Égalité",
      url: "https://www.haut-conseil-egalite.gouv.fr/sites/hce/files/2026-01/HCE-2026-STER-Rapport_Sexisme--v04.pdf",
      date: "données novembre 2025, publication 2026",
    },
    additionalSources: [
      {
        label: "Baromètre Sexisme - Vague 5",
        publisher: "Toluna Harris Interactive / DGCS / HCE",
        url: "https://www.haut-conseil-egalite.gouv.fr/sites/hce/files/2026-01/Rapport%20Toluna%20Harris%20-%20Barom%C3%A8tre%20sexisme%20Vague%205%20-%202025%20%28DGCS%20-%20HCE%29.pdf",
        date: "novembre 2025",
      },
      {
        label: "Baromètre Sexisme 2026 - données brutes",
        publisher: "data.gouv.fr / Haut Conseil à l'Égalité",
        url: "https://www.data.gouv.fr/datasets/barometre-sexisme-2026-1",
        date: "10 mars 2026",
      },
    ],
    translations: {
      en: {
        title: "Sexual consent: gaps between disapproval and reported situations",
        summary:
          "The HCE 2026 report, based on the survey conducted in November 2025, states that 26% of men say they have already doubted their partner's consent. It also notes that 24% of men consider it normal for a woman to accept sex out of duty or to please her partner, 17% think a woman can be convinced after saying no, and 15% think a sexually assaulted woman can be partly responsible for her situation.",
        nuance:
          "The entry combines several survey items: some are self-reported situations and others are opinions. It does not describe all men, does not measure actual offences, and does not establish individual causality. The source uses survey categories for men and women and does not measure chromosomes.",
        sourcePopulation:
          "Population measured by the source: men surveyed in France in the November 2025 HCE/Toluna Harris barometer. The source does not measure chromosomes.",
        tags: ["consent", "sexual violence", "France", "HCE", "opinion"],
      },
    },
    confidence: "forte",
    lastChecked: "21 juin 2026",
    nuance:
      "La fiche regroupe plusieurs items du baromètre: certains portent sur des situations déclarées, d'autres sur des opinions. Elle ne décrit pas tous les hommes, ne mesure pas les infractions réellement commises et n'établit pas une causalité individuelle. La source utilise les catégories d'enquête hommes/femmes et ne mesure pas les chromosomes.",
  },
  {
    id: "hommes-recits-antifeministes-hce-2025",
    side: "hommes",
    angle: "perception",
    domain: "Droits",
    title: "Récits antiféministes plus déclarés chez les hommes",
    metric: "60 %",
    summary:
      "Dans le baromètre cité par le HCE, 60 % des hommes pensent que les féministes veulent que les femmes aient plus de pouvoir que les hommes, et 60 % estiment que les féministes ont des demandes exagérées envers les hommes. Le rapport indique aussi que 39 % des hommes, contre 25 % des femmes, estiment que le féminisme menace la place et le rôle des hommes dans la société.",
    tags: ["féminisme", "antiféminisme", "opinion", "France", "HCE"],
    source: {
      label: "Rapport 2026 sur l'état des lieux du sexisme en France",
      publisher: "Haut Conseil à l'Égalité",
      url: "https://www.haut-conseil-egalite.gouv.fr/sites/hce/files/2026-01/HCE-2026-STER-Rapport_Sexisme--v04.pdf",
      date: "données novembre 2025, publication 2026",
    },
    additionalSources: [
      {
        label: "Baromètre Sexisme - Vague 5",
        publisher: "Toluna Harris Interactive / DGCS / HCE",
        url: "https://www.haut-conseil-egalite.gouv.fr/sites/hce/files/2026-01/Rapport%20Toluna%20Harris%20-%20Barom%C3%A8tre%20sexisme%20Vague%205%20-%202025%20%28DGCS%20-%20HCE%29.pdf",
        date: "novembre 2025",
      },
    ],
    translations: {
      en: {
        title: "Anti-feminist narratives are reported more often among men",
        summary:
          "In the barometer cited by the HCE, 60% of men think feminists want women to have more power than men, and 60% think feminists make excessive demands on men. The report also states that 39% of men, compared with 25% of women, think feminism threatens men's place and role in society.",
        nuance:
          "These figures measure agreement with opinion statements, not membership in a movement or intent. The comparison also shows that some women endorse the same statements, while the level measured among men is higher. Isora classifies these items as anti-feminist opinions; they do not establish masculinism in Isora's editorial sense, virilism, misogyny or violent conduct.",
        sourcePopulation:
          "Population measured by the source: people surveyed in France in the November 2025 HCE/Toluna Harris barometer, with several items reported for men and one men/women comparison. The source does not measure chromosomes.",
        tags: ["feminism", "anti-feminism", "opinion", "France", "HCE"],
      },
    },
    confidence: "forte",
    lastChecked: "11 août 2026",
    nuance:
      "Ces chiffres mesurent l'accord avec des affirmations d'opinion, pas l'appartenance à un mouvement ni une intention individuelle. La comparaison indique aussi qu'une partie des femmes adhère à certaines formulations, avec un niveau mesuré plus élevé chez les hommes. Isora classe ces items comme opinions antiféministes; ils n'établissent ni un masculinisme au sens éditorial du site, ni un virilisme, ni une misogynie, ni un comportement violent.",
  },
  {
    id: "hommes-vocabulaire-masculinisme-pejoratif",
    side: "hommes",
    angle: "perception",
    domain: "Droits",
    title: "Masculinisme : définition Isora et usages péjoratifs des sources",
    metric: "4 axes",
    summary:
      "Isora emploie masculinisme pour le combat factuel et pacifique contre les asymétries en défaveur des garçons et des hommes. Lorsqu'une source utilise ce mot pour désigner l'antiféminisme, le virilisme, la misogynie ou des actes violents, le site conserve son intitulé exact pour la traçabilité mais ne reprend pas cette qualification à son compte. L'opposition de principe ou la disqualification systématique de ce combat pacifique relève de l'antimasculinisme. Chaque élément est classé séparément selon son contenu observable.",
    tags: [
      "vocabulaire",
      "masculinisme",
      "féminisme",
      "antiféminisme",
      "antimasculinisme",
      "virilisme",
      "féminilisme",
      "dictionnaires",
      "représentations",
    ],
    source: {
      label: "Grand dictionnaire terminologique - masculinisme",
      publisher: "Office québécois de la langue française / Grand dictionnaire terminologique",
      url: "https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/8396389/masculinisme",
      date: "2020",
    },
    additionalSources: [
      {
        label: "Définitions : masculinisme",
        publisher: "Larousse",
        url: "https://www.larousse.fr/dictionnaires/francais/masculinisme/49698",
        date: "consulté le 25 juin 2026",
      },
      {
        label: "Définition Le Robert : masculinisme",
        publisher: "Le Robert",
        url: "https://dictionnaire.lerobert.com/definition/masculinisme",
        date: "consulté le 25 juin 2026",
      },
      {
        label: "Dictionnaire de l'Académie française - masculinisme",
        publisher: "Académie française, 10e édition",
        url: "https://www.dictionnaire-academie.fr/article/B0M00085",
        date: "publié en juin 2026",
      },
      {
        label:
          "Rapport 2026 sur l'état des lieux du sexisme en France : la menace masculiniste — intitulé de la source, non repris par Isora",
        publisher: "Haut Conseil à l'Égalité",
        url: "https://www.haut-conseil-egalite.gouv.fr/rapport-2026-sur-letat-des-lieux-du-sexisme-en-france-la-menace-masculiniste",
        date: "21 janvier 2026",
      },
      {
        label:
          "Mascus : la nouvelle offensive contre les femmes — intitulé de la source, non repris par Isora",
        publisher: "Sénat, Délégation aux droits des femmes",
        url: "https://www.senat.fr/rap/r25-776-1/r25-776-1_mono.html",
        date: "23 juin 2026",
      },
      {
        label: "Définitions : féminisme",
        publisher: "Larousse",
        url: "https://www.larousse.fr/dictionnaires/francais/f%C3%A9minisme/33213",
        date: "consulté le 25 juin 2026",
      },
      {
        label: "Dictionnaire de l'Académie française - féminisme",
        publisher: "Académie française, 9e édition",
        url: "https://www.dictionnaire-academie.fr/article/A9F0434",
        date: "consulté le 25 juin 2026",
      },
      {
        label: "Virilité défensive, masculinité créatrice",
        publisher: "Pascale Molinier / Travail, genre et sociétés",
        url: "https://shs.cairn.info/revue-travail-genre-et-societes-2000-1-page-25?lang=fr",
        date: "2000",
      },
      {
        label: "Faut-il repenser le concept de masculinité hégémonique ?",
        publisher: "R. W. Connell et James W. Messerschmidt / Terrains & travaux",
        url: "https://shs.cairn.info/revue-terrains-et-travaux-2015-2-page-151?lang=fr",
        date: "traduction française 2015, article original 2005",
      },
      {
        label: "Définitions : misogyne",
        publisher: "Larousse",
        url: "https://www.larousse.fr/dictionnaires/francais/misogyne/51773",
        date: "consulté le 25 juin 2026",
      },
      {
        label: "Définitions : misandre",
        publisher: "Larousse",
        url: "https://www.larousse.fr/dictionnaires/francais/misandre/51743",
        date: "consulté le 25 juin 2026",
      },
      {
        label: "It’s time to revolutionise parental leave – for women, for families, for our future",
        publisher: "The Fawcett Society",
        url: "https://www.fawcettsociety.org.uk/blog/its-time-to-revolutionise-parental-leave-for-women-for-families-for-our-future",
        date: "2025",
      },
      {
        label: "Maternity, paternity and parental leave: Briefing for a new government",
        publisher: "Women's Budget Group",
        url: "https://www.wbg.org.uk/publication/maternity-paternity-and-parental-leave-briefing-for-a-new-government/",
        date: "17 juin 2024",
      },
      {
        label: "State of the World's Fathers",
        publisher: "Equimundo / MenCare",
        url: "https://www.equimundo.org/state-of-the-worlds-fathers-research/",
        date: "consulté le 25 juin 2026",
      },
      {
        label: "Alliance internationale MenEngage - page d'accueil",
        publisher: "MenEngage Alliance",
        url: "https://menengage.org/",
        date: "consulté le 25 juin 2026",
      },
    ],
    translations: {
      en: {
        title: "Masculinism: Isora's definition and sources' pejorative uses",
        summary:
          "Isora uses masculinism for factual and peaceful action against asymmetries disadvantaging boys and men. When a source uses the French word masculinisme for anti-feminism, virilism, misogyny or violent acts, the site preserves the exact source title for traceability but does not adopt that classification. Principled opposition to, or systematic disqualification of, that peaceful advocacy is anti-masculinism. Each element is classified separately from observable content.",
        nuance:
          "Updated on 11 August 2026: Isora separates four independent axes. Advocacy: feminism addresses asymmetries disadvantaging girls and women; masculinism addresses those disadvantaging boys and men. Principled opposition or systematic disqualification: anti-feminism and anti-masculinism. Traditional gender-role norms: virilism prescribes a traditional virile male role; the editorial neologism féminilisme prescribes a traditional feminine female role. Hostility: misandry means hatred or contempt of men; misogyny means hatred or contempt of women. A source title or quotation is preserved exactly, but its terminology does not control Isora's classification. Each qualification requires separate observable evidence, and a disagreement with one statistic, method or claim is not enough.",
        sourcePopulation:
          "Material examined by the sources: dictionary and terminology entries for the French words masculinisme, féminisme, misogyne and misandre; 2026 public reports by the HCE and the French Senate; and social-science work on virility, hegemonic masculinity and emphasized femininity. These sources do not measure chromosomes.",
        tags: [
          "vocabulary",
          "masculinism",
          "feminism",
          "anti-feminism",
          "anti-masculinism",
          "virilism",
          "féminilisme",
          "dictionaries",
          "representations",
        ],
      },
    },
    confidence: "forte",
    lastChecked: "11 août 2026",
    nuance:
      "Mise à jour du 11 août 2026 : Isora sépare quatre axes indépendants. Combat : féminisme pour les asymétries en défaveur des filles et des femmes; masculinisme pour celles en défaveur des garçons et des hommes. Opposition de principe ou disqualification systématique : antiféminisme et antimasculinisme. Normes de rôles traditionnels : virilisme et féminilisme. Hostilité : misandrie et misogynie. Le titre ou la citation d'une source reste exact, mais son vocabulaire ne détermine pas la qualification d'Isora. Chaque qualification exige un contenu observable distinct, et un désaccord avec une statistique, une méthode ou une revendication précise ne suffit pas. Une revendication masculine pacifique ne doit jamais être assimilée à l'antiféminisme, au virilisme, à la misogynie ou à la violence par simple association.",
  },
  {
    id: "hommes-perception-garde-enfants-hce-2025",
    side: "hommes",
    angle: "perception",
    domain: "Justice",
    title: "Garde des enfants : perception d'un avantage aux mères et demandes des pères",
    metric: "64 % vs 48 %",
    summary:
      "Le rapport HCE indique que 64 % des hommes et 48 % des femmes estiment que les femmes sont avantagées par la justice pour obtenir la garde des enfants. Il met ce résultat en regard d'une étude du ministère de la Justice selon laquelle, parmi les demandes exprimées par les pères dans le cadre étudié, 58 % demandent une résidence principale chez la mère, 19 % une résidence alternée et 15 % une résidence principale chez eux; 93 % des demandes des pères ont été satisfaites.",
    tags: ["justice", "famille", "garde des enfants", "opinion", "France"],
    source: {
      label: "Rapport 2026 sur l'état des lieux du sexisme en France",
      publisher: "Haut Conseil à l'Égalité",
      url: "https://www.haut-conseil-egalite.gouv.fr/sites/hce/files/2026-01/HCE-2026-STER-Rapport_Sexisme--v04.pdf",
      date: "données novembre 2025, publication 2026",
    },
    additionalSources: [
      {
        label: "La résidence des enfants de parents séparés : de la demande des parents à la décision du juge",
        publisher: "Ministère de la Justice",
        url: "https://www.justice.gouv.fr/documentation/ressources/residence-enfants-parents-separes",
        date: "2013",
      },
    ],
    translations: {
      en: {
        title: "Child residence: perception of an advantage for mothers and fathers' requests",
        summary:
          "The HCE report states that 64% of men and 48% of women think women are advantaged by courts in obtaining child residence. It compares this with a Ministry of Justice study indicating that, among fathers' requests in the studied scope, 58% asked for the child's main residence to be with the mother, 19% for alternating residence and 15% for main residence with the father; 93% of fathers' requests were granted.",
        nuance:
          "The first figure is an opinion measure, while the second concerns a specific set of court-related requests and decisions. It does not settle every custody dispute and does not by itself measure all informal arrangements, negotiation pressures or family constraints before a court decision.",
        sourcePopulation:
          "Population measured by the sources: people surveyed in France on perceptions of family justice, and fathers' requests studied by the French Ministry of Justice. The sources do not measure chromosomes.",
        tags: ["justice", "family", "child residence", "opinion", "France"],
      },
    },
    confidence: "moyenne",
    lastChecked: "21 juin 2026",
    nuance:
      "Le premier chiffre est une mesure d'opinion, tandis que le second porte sur un ensemble précis de demandes et décisions judiciaires. Il ne tranche pas tous les conflits de garde et ne mesure pas à lui seul les arrangements informels, les pressions de négociation ou les contraintes familiales avant décision.",
  },
  {
    "id": "hommes-attribution-laxisme-justice-violences-sexuelles",
    "side": "hommes",
    "angle": "perception",
    "domain": "Justice",
    "title": "Violences sexuelles : la justice française n'est pas un corps exclusivement masculin",
    "metric": "75 % juges · 64 % parquet",
    "summary": "Au 31 décembre 2025, les femmes représentent 75 % des juges professionnels et 64 % des procureurs dans les juridictions judiciaires françaises ; la part féminine des personnels des tribunaux et parquets est de 83 %. Le juge rend les décisions ; le procureur demande l’application de la loi et conduit l’action pénale. Ces catégories ne couvrent pas tous les métiers ni toutes les juridictions de la justice française.",
    "tags": [
      "justice",
      "violences sexuelles",
      "magistrats",
      "juges",
      "procureurs",
      "greffiers",
      "France"
    ],
    "source": {
      "label": "Références statistiques justice 2026 — fiche 1.2 : Les magistrats et les personnels de la justice en juridiction",
      "publisher": "Ministère de la Justice / SSER, Direction des services judiciaires",
      "url": "https://www.justice.gouv.fr/sites/default/files/2026-11/RSJ2026%201_2.pdf",
      "date": "12 novembre 2026 ; données au 31 décembre 2025"
    },
    "additionalSources": [
      {
        "label": "Les magistrats du siège — fonctions des juges",
        "publisher": "Ministère de la Justice",
        "url": "https://www.justice.gouv.fr/justice-france/acteurs-justice/magistrats/magistrats-du-siege",
        "date": "consulté le 13 novembre 2026"
      },
      {
        "label": "Les magistrats du parquet — fonctions des procureurs",
        "publisher": "Ministère de la Justice",
        "url": "https://www.justice.gouv.fr/magistrats-du-parquet",
        "date": "consulté le 13 novembre 2026"
      },
      {
        "label": "Les personnels de greffe — assistance et authenticité des actes",
        "publisher": "Ministère de la Justice",
        "url": "https://www.justice.gouv.fr/justice-france/acteurs-justice/personnels-greffe",
        "date": "consulté le 13 novembre 2026"
      }
    ],
    "translations": {
      "en": {
        "title": "Sexual violence: the French justice system is not an exclusively male body",
        "summary": "On 31 December 2025, women represented 75% of professional judges and 64% of prosecutors in French judicial courts; women accounted for 83% of court and prosecution office staff. Judges issue decisions; prosecutors request application of the law and conduct criminal proceedings. These categories do not cover every occupation or every branch of the French justice system.",
        "nuance": "Updated on 13 November 2026: section 1.2 of Justice Statistical References 2026, released on 12 November, replaces the 2024 figures with 2025 data. Prosecutor and staff counts are expressed in full-time equivalents, a unit reflecting working time; they must not be added to the headcount of professional judges. Magistrates working in central government administration are excluded. Proportions vary by role and court level. Workforce composition measures neither sentencing severity nor bias according to a magistrate’s sex, and assigns no collective responsibility to women or men. Court clerks assist magistrates and authenticate documents; they do not decide guilt or sentencing.",
        "sourcePopulation": "Population measured by the sources: professional judges, prosecutors and staff in French judicial courts on 31 December 2025; magistrates assigned to central government administration and other institutions are excluded. Women/men are the statistical categories used by the sources, which do not measure chromosomes.",
        "tags": [
          "justice",
          "sexual violence",
          "judges",
          "prosecutors",
          "court clerks",
          "France"
        ]
      }
    },
    "confidence": "forte",
    "lastChecked": "13 novembre 2026",
    "nuance": "Actualisation du 13 novembre 2026 : la fiche 1.2 des Références statistiques justice 2026, mise en ligne le 12 novembre, remplace les données 2024 par celles de 2025. Les effectifs de procureurs et de personnels sont exprimés en équivalents temps plein, une unité tenant compte du temps de travail ; ils ne doivent pas être additionnés aux personnes physiques des juges professionnels. Les magistrats affectés à l’administration centrale sont exclus. Les proportions varient selon la fonction et le degré de juridiction. Cette composition ne mesure ni la sévérité des peines ni un biais selon le sexe du magistrat, et n’attribue aucune responsabilité collective aux femmes ou aux hommes. Les greffiers assistent les magistrats et authentifient les actes ; ils ne décident pas de la culpabilité ou de la peine."
  },
  {
    id: "hommes-sanctions-penales-plus-lourdes",
    side: "hommes",
    domain: "Justice",
    title: "Hommes plus exposés aux sanctions pénales lourdes",
    metric: "41 % vs 18 %",
    summary:
      "En France, le ministère de la Justice indique que, pour les vols et recels entre 2018 et 2022, 41 % des hommes condamnés reçoivent une peine d'emprisonnement ferme ou partiellement ferme, contre 18 % des femmes condamnées pour le même type d'infractions. L'Insee conclut aussi que les femmes condamnées bénéficient de sanctions moins lourdes, et que les écarts ne disparaissent pas totalement après prise en compte du nombre d'infractions et des antécédents pour les atteintes aux biens ou aux personnes. Aux États-Unis, une étude sur les affaires fédérales estime qu'à infraction d'arrestation, antécédents et autres observables comparables, les hommes reçoivent en moyenne des peines 63 % plus longues que les femmes.",
    tags: ["justice", "peines", "prison", "France", "États-Unis"],
    source: {
      label: "Femmes et hommes devant la justice pénale",
      publisher: "Ministère de la Justice / SSER",
      url: "https://www.justice.gouv.fr/sites/default/files/2024-03/INFO%20RAPIDE%20JUSTICE-13.pdf",
      date: "2024",
    },
    additionalSources: [
      {
        label: "Un traitement judiciaire différent entre femmes et hommes délinquants",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/2586464?sommaire=2586548",
        date: "2017",
      },
      {
        label: "Estimating Gender Disparities in Federal Criminal Cases",
        publisher: "University of Michigan Law School",
        url: "https://repository.law.umich.edu/law_econ_current/57/",
        date: "2012",
      },
      {
        label: "2017 Demographic Differences in Federal Sentencing",
        publisher: "United States Sentencing Commission",
        url: "https://www.ussc.gov/research/research-reports/2017-demographic-differences-federal-sentencing",
        date: "2017",
      },
      {
        label: "Les logiques genrées des sanctions pénales",
        publisher: "INED",
        url: "https://www.ined.fr/fr/actualites/logiques-genrees-sanctions-penales",
        date: "2026",
      },
    ],
    confidence: "moyenne",
    lastChecked: "16 juin 2026",
    nuance:
      "Cette fiche ne prouve pas une règle universelle mondiale. Pour parler de 'même délit', il faut contrôler la gravité exacte, le rôle dans l'affaire, la récidive, les antécédents, la situation pré-procès et les éléments de personnalité pris en compte par le juge. Les sources françaises et américaines documentent néanmoins une asymétrie robuste sur la prison et la sévérité des peines; l'INED note aussi que les femmes peuvent recevoir des amendes plus élevées lorsqu'elles sont condamnées à l'amende.",
  },
  {
    id: "hommes-conge-paternite-ocde",
    side: "hommes",
    domain: "Famille",
    title: "Pères limités par un congé paternité payé très court",
    metric: "2,4 sem.",
    summary:
      "Dans l'Organisation de coopération et de développement économiques (OCDE), le congé paternité payé reste court: la moyenne est d'environ 2,4 semaines en 2024.",
    tags: ["famille", "paternité", "travail", "OCDE"],
    source: {
      label: "Paid leave for fathers",
      publisher: "OCDE - Organisation de coopération et de développement économiques",
      url: "https://www.oecd.org/en/publications/paid-leave-for-fathers_07442bed-en/full-report.html",
      date: "2024",
    },
    confidence: "forte",
    lastChecked: "15 juin 2026",
    nuance:
      "Des congés plus longs et mieux indemnisés peuvent soutenir la coparentalité, mais leur usage dépend aussi des normes professionnelles et familiales.",
  },
  {
    id: "hommes-autonomie-corporelle-circoncision",
    side: "hommes",
    domain: "Autonomie",
    title: "Circoncision des garçons décidée avant leur consentement",
    metric: "36,7-38,7 %",
    summary:
      "Une étude PLOS One estime la prévalence mondiale de la circoncision masculine autour de 36,7 % à 38,7 %, souvent pour des raisons religieuses ou culturelles.",
    tags: ["autonomie corporelle", "santé", "religieux", "enfance"],
    source: {
      label: "Global prevalence of male circumcision",
      publisher: "PLOS One",
      url: "https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0298387",
      date: "2024",
    },
    confidence: "forte",
    lastChecked: "15 juin 2026",
    nuance:
      "Le sujet implique santé publique, religion, consentement et droits de l'enfant. Les sources documentent un enjeu d'autonomie corporelle sans mesurer les motivations familiales au cas par cas.",
  },
  {
    id: "hommes-deces-professionnels-etats-unis-2024",
    side: "hommes",
    domain: "Travail",
    title: "Hommes très majoritaires parmi les décès professionnels aux États-Unis",
    metric: "91,9 %",
    summary:
      "Aux États-Unis, les femmes représentent 8,1 % des décès professionnels recensés en 2024, soit environ 91,9 % pour les hommes. Le risque global a fortement baissé depuis les années 1970, mais l'asymétrie masculine persiste.",
    tags: ["travail", "sécurité", "États-Unis", "mortalité"],
    source: {
      label: "National Census of Fatal Occupational Injuries in 2024",
      publisher: "BLS",
      url: "https://www.bls.gov/news.release/cfoi.nr0.htm",
      date: "2024",
    },
    additionalSources: [
      {
        label: "Commonly Used Statistics",
        publisher: "OSHA",
        url: "https://www.osha.gov/data/commonstats",
        date: "2026",
      },
    ],
    confidence: "forte",
    lastChecked: "30 juin 2026",
    nuance:
      "Dans les pays industrialisés, prévention, mécanisation et droit du travail ont réduit le risque depuis 1970. Les données récentes montrent néanmoins une surreprésentation masculine dans les accidents mortels au travail.",
  },
  {
    id: "hommes-ukraine-restrictions-sortie-2022-2025",
    side: "hommes",
    domain: "Conflits",
    title: "Hommes ukrainiens d'âge militaire limités à la frontière",
    metric: "18-60 ans",
    summary:
      "Après l'invasion russe du 24 février 2022, la loi martiale ukrainienne a fortement limité la sortie du territoire des hommes citoyens ukrainiens d'âge militaire, avec exceptions. En août 2025, la règle a été assouplie pour les 18-22 ans.",
    tags: ["conflits", "Ukraine", "conscription", "mobilité"],
    source: {
      label: "Labour-market integration of beneficiaries of temporary protection from Ukraine",
      publisher: "OECD / EMN",
      url: "https://www.oecd.org/content/dam/oecd/en/topics/policy-issues/migration/OECD-EMN%20Inform_%20Labour-market-integration-of-beneficiaries-of-temporary-protection-from-Ukraine.pdf",
      date: "2023",
    },
    additionalSources: [
      {
        label: "War in Ukraine: Government allows 18-to-22-year-olds to leave country once again",
        publisher: "Le Monde",
        url: "https://www.lemonde.fr/en/international/article/2025/08/28/war-in-ukraine-government-allows-18-to-22-year-olds-to-leave-country-once-again_6744802_4.html",
        date: "2025",
      },
      {
        label: "Ukraine emergency",
        publisher: "USA for UNHCR",
        url: "https://www.unrefugees.org/emergencies/ukraine/",
        date: "2026",
      },
    ],
    confidence: "forte",
    lastChecked: "15 juin 2026",
    nuance:
      "Cette fiche décrit un état daté des restrictions ukrainiennes. Les âges, exceptions et assouplissements évoluent et doivent être vérifiés au moment de lecture.",
  },
  {
    id: "femmes-ecart-salaire",
    side: "femmes",
    domain: "Revenus",
    title: "Salaire inférieur pour une femme à profil comparable à un homme",
    metric: "3,0-4,8 %",
    summary:
      "L'Insee distingue plusieurs niveaux de comparaison. En 2024, l'écart de salaire net en équivalent temps plein est de 14,0 % sur son champ principal récent, mais tombe à 3,6 % à même emploi dans le même établissement. Dans la fonction publique en 2022, les écarts en EQTP varient fortement selon les versants, mais se réduisent à 3,0 % dans l'État, 4,0 % dans l'hospitalière et 4,8 % dans la territoriale à profil identique.",
    tags: ["revenus", "travail", "sociétal", "juridique"],
    source: {
      label: "Les inégalités salariales entre les femmes et les hommes mesurées par l'Insee",
      publisher: "HCREP / Insee",
      url: "https://www.strategie-plan.gouv.fr/files/2025-03/04032025_HCREP-INSEE.pdf",
      date: "2025",
    },
    additionalSources: [
      {
        label: "Écart de salaire entre femmes et hommes en 2024",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/8743657",
        date: "2026",
      },
      {
        label:
          "À volume annuel de travail égal, le salaire net moyen de la fonction publique est inférieur de 3,7 % à celui du secteur privé",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/8386049",
        date: "2025",
      },
    ],
    translations: {
      en: {
        title: "The women-men pay gap is much smaller at comparable profile",
        summary:
          "Insee distinguishes several levels of comparison. In 2024, the net full-time-equivalent wage gap is 14.0% in its main recent scope, but falls to 3.6% for the same job in the same establishment. In the public sector in 2022, full-time-equivalent gaps vary widely across branches, but fall to 3.0% in central government, 4.0% in hospitals and 4.8% in local government at identical profile.",
        nuance:
          "The data is not a simple 'equal pay for equal work' measure. Raw gaps combine working time, occupations, sectors, hierarchical positions and access to very high wages. Gaps at comparable job or profile are much smaller, but they do not by themselves measure pay discrimination: they do not always capture experience, seniority, education, career interruptions or the mechanisms that steer people toward lower-paid occupations.",
        sourcePopulation:
          "Population measured by the source: women and men in Insee wage statistics. The source does not measure chromosomes.",
        tags: ["income", "work", "social", "legal"],
      },
    },
    confidence: "forte",
    lastChecked: "16 juin 2026",
    nuance:
      "La donnée ne correspond pas à un simple 'à travail égal'. Les écarts bruts agrègent volume de travail, métiers, secteurs, positions hiérarchiques et accès aux très hauts salaires. Les écarts à poste ou profil comparable sont nettement plus faibles, mais ne mesurent pas à eux seuls la discrimination salariale: ils ne captent pas toujours l'expérience, l'ancienneté, le diplôme, les interruptions de carrière ni les mécanismes d'orientation vers les métiers moins rémunérés.",
  },
  {
    id: "hommes-femmes-taxe-rose-prix-genres",
    side: "femmes",
    angle: "perception",
    domain: "Revenus",
    title: "Taxe rose : des prix genrés existent, sans surcoût féminin généralisé",
    metric: "écarts mixtes",
    summary:
      "En France, l'avis du Conseil national de la consommation sur le marketing différencié indique que les relevés de prix réalisés sur un périmètre limité ont trouvé des différences tour à tour en défaveur des hommes et des femmes, sans faire ressortir de surcoût généralisé pour les femmes, sauf pour les crèmes hydratantes. Aux États-Unis, l'article publié en 2023 dans Marketing Science sur les produits de grande consommation ne trouve pas non plus de surcoût féminin systématique: certains écarts vont dans un sens, d'autres dans l'autre.",
    tags: ["femmes", "hommes", "taxe rose", "prix genrés", "marketing", "revenus"],
    source: {
      label: "Avis du Conseil national de la consommation - Marketing différencié",
      publisher: "Conseil national de la consommation / DGCCRF",
      url: "https://www.economie.gouv.fr/files/files/directions_services/dgccrf/boccrf/2017/17_02/avis-cnc-marketing.pdf",
      date: "13 décembre 2016",
    },
    additionalSources: [
      {
        label: "Gender-Based Pricing in Consumer Packaged Goods: A Pink Tax?",
        publisher: "Marketing Science / INFORMS",
        url: "https://doi.org/10.1287/mksc.2023.1452",
        date: "2023",
      },
      {
        label: "Gender-Related Price Differences for Goods and Services",
        publisher: "U.S. Government Accountability Office",
        url: "https://www.gao.gov/products/gao-18-500",
        date: "2018",
      },
      {
        label: "From Cradle to Cane: The Cost of Being a Female Consumer",
        publisher: "New York City Department of Consumer Affairs",
        url: "https://www.nyc.gov/assets/dca/downloads/pdf/partners/Study-of-Gender-Pricing-in-NYC.pdf",
        date: "2015",
      },
    ],
    translations: {
      en: {
        title: "Pink tax: gendered prices exist, without a generalized female surcharge",
        summary:
          "In France, the National Consumer Council opinion on differentiated marketing states that price checks on a limited scope found differences alternately disadvantaging men and women, without showing a generalized surcharge for women, except for moisturizing creams. In the United States, the 2023 Marketing Science article on consumer packaged goods likewise found no systematic female surcharge: some gaps favored women, others men.",
        nuance:
          "The pink tax is not a legal tax. The evidence supports a narrower claim: gendered marketing can create price differences for some similar products, but the direction varies by category. The 2023 Marketing Science article also reports that more than 80% of the products studied were gendered, while apples-to-apples comparisons with similar ingredients did not show a systematic premium for women's variants. Prices can also reflect packaging, formulation, volumes, services, brand positioning, demand and willingness to pay. Market segmentation may still rely on gender norms, so the phenomenon is neither imaginary nor universally one-sided.",
        sourcePopulation:
          "Population measured by the sources: gendered consumer products and services compared in France and the United States. The sources do not measure chromosomes.",
        tags: ["women", "men", "pink tax", "gendered prices", "marketing", "income"],
      },
    },
    confidence: "forte",
    lastChecked: "25 juin 2026",
    nuance:
      "La taxe rose n'est pas une taxe légale. Les sources soutiennent une conclusion plus étroite: le marketing genré peut créer des écarts de prix sur certains produits similaires, mais le sens varie selon les catégories. L'article publié en 2023 dans Marketing Science indique aussi que plus de 80 % des produits étudiés sont genrés, tout en ne trouvant pas de surcoût systématique pour les variantes féminines à ingrédients comparables. Les prix peuvent aussi refléter l'emballage, la composition, les volumes, la prestation, le positionnement de marque, la demande et la disposition à payer. La segmentation de marché peut néanmoins s'appuyer sur des normes de genre: le phénomène n'est donc ni imaginaire ni universellement à sens unique.",
  },
  {
    id: "femmes-temps-partiel",
    side: "femmes",
    angle: "perception",
    domain: "Travail",
    title: "Temps partiel plus fréquent chez les femmes, lecture ambivalente",
    metric: "26,8 % vs 8,7 %",
    summary:
      "En 2024, 26,8 % des femmes en emploi travaillent à temps partiel contre 8,7 % des hommes. Ce recours plus fréquent ne dit pas à lui seul si l'asymétrie est un désavantage, un accès plus accepté ou un mélange des deux selon les situations.",
    tags: ["travail", "famille", "revenus", "sociétal", "hommes"],
    source: {
      label: "Emploi - Caractéristiques des emplois en 2024",
      publisher: "Insee",
      url: "https://www.insee.fr/fr/statistiques/8612530",
      date: "14 novembre 2024",
    },
    additionalSources: [
      {
        label: "Temps partiel - Emploi, chômage, revenus du travail",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/8376858?sommaire=8376908",
        date: "2025",
      },
      {
        label:
          "Fathers' Perceptions of the Availability of Flexible Working Arrangements: Evidence from the UK",
        publisher: "Work, Employment and Society / SAGE",
        url: "https://journals.sagepub.com/doi/10.1177/0950017020946687",
        date: "2021",
      },
      {
        label: "Paid leave for fathers",
        publisher: "OCDE",
        url: "https://www.oecd.org/en/publications/paid-leave-for-fathers_07442bed-en/full-report.html",
        date: "2025",
      },
    ],
    translations: {
      en: {
        title: "Part-time work is more frequent among women, with an ambivalent reading",
        summary:
          "In 2024, 26.8% of women in employment worked part-time, compared with 8.7% of men. This higher use does not by itself show whether the asymmetry is a disadvantage, more accepted access, or a mix of both depending on the situation.",
        nuance:
          "This entry describes a gendered asymmetry in the use and perception of part-time work, not an automatic disadvantage experienced by every woman working part-time. Part-time work can reduce income, career progression or pension rights when it is constrained or poorly paid; it can also represent more socially accepted access to reduced working time for women. Conversely, the asymmetry may disadvantage men when reduced working time is less offered, less accepted or harder to obtain for family or professional reasons. The Insee source measures part-time employment, not all requests accepted or refused by sex; the complementary sources concern perceived access to flexible arrangements and fathers' leave.",
        sourcePopulation:
          "Population measured by the sources: women and men in employment in Insee labour-market statistics, plus employees and parents in the complementary sources. The source does not measure chromosomes.",
        tags: ["work", "family", "income", "social", "men"],
      },
    },
    confidence: "forte",
    lastChecked: "5 juillet 2026",
    nuance:
      "Cette fiche décrit une asymétrie d'usage et de perception du temps partiel, pas automatiquement un désavantage subi par chaque femme à temps partiel. Le temps partiel peut réduire le revenu, la progression professionnelle ou les droits à retraite lorsqu'il est contraint ou peu rémunéré; il peut aussi correspondre à un accès plus accepté à une réduction du temps de travail pour les femmes. Inversement, l'asymétrie peut défavoriser des hommes lorsque le temps partiel est moins proposé, moins accepté ou plus difficile à obtenir pour raisons familiales ou professionnelles. La source Insee mesure l'emploi à temps partiel, pas l'ensemble des demandes acceptées ou refusées selon le sexe; les sources complémentaires portent sur l'accès perçu aux arrangements flexibles et sur le congé des pères.",
  },
  {
    "id": "femmes-violences-conjugales",
    "side": "femmes",
    "domain": "Violences",
    "title": "Femmes majoritaires parmi les victimes conjugales enregistrées",
    "metric": "84 %",
    "summary": "En 2025, les femmes représentent 84 % des 284 681 enregistrements de victimes de violences conjugales en France, soit environ 285 000. Il s’agit de violences commises par un partenaire ou ex-partenaire ; une personne peut être comptée plusieurs fois si plusieurs infractions différentes la concernent dans la procédure.",
    "tags": [
      "violences",
      "sécurité",
      "juridique",
      "sociétal"
    ],
    "source": {
      "label": "Violences conjugales enregistrées en 2025 — figure 1 et méthode, Interstats Info rapide n° 69",
      "publisher": "Ministère de l’Intérieur / SSMSI",
      "url": "https://statistiques.interieur.gouv.fr/ssmsi/files/ssmsi/2026-11/IR69%20Violences%20conjugales.pdf",
      "date": "5 novembre 2026 ; données 2025"
    },
    "additionalSources": [
      {
        "label": "Publication du bilan des violences conjugales enregistrées en 2025",
        "publisher": "Ministère de l’Intérieur / SSMSI",
        "url": "https://statistiques.interieur.gouv.fr/ssmsi/publications/violences-conjugales-enregistrees-par-les-services-de-securite-nouvelle-hausse-de-5-en",
        "date": "5 novembre 2026"
      },
      {
        "label": "Vécu et ressenti en matière de sécurité — édition 2025, champ et révision des taux de plainte",
        "publisher": "Ministère de l’Intérieur / SSMSI",
        "url": "https://statistiques.interieur.gouv.fr/ssmsi/files/ssmsi/2026-11/SSMSI%20-%20VRS-2026.pdf",
        "date": "29 octobre 2026 ; enquête 2025, faits 2024"
      }
    ],
    "translations": {
      "en": {
        "title": "Women form the majority of recorded domestic violence victims",
        "summary": "In 2025, women accounted for 84% of the 284,681 domestic violence victim records in France, approximately 285,000. The violence was committed by a current or former partner; a person may be counted more than once when different offences concern them within a case.",
        "nuance": "Updated to the SSMSI report published on 5 November 2026, Figure 1 and methodology. The scope covers people aged 15 and over; records increased by 5%, and 31% concerned events before 2025. This does not establish the trend in all violence experienced. The separate 13% police complaint rate comes from VRS 2025, for events in 2024 among adults in ordinary households in the covered territories, across both sexes. It does not refer to the 285,000 records. Complaint-rate estimation was revised; the former “one in six victims” statement is not directly comparable. These data provide no separate correction for underreporting by women and men.",
        "sourcePopulation": "Population measured by the main source: domestic violence victims aged 15 and over recorded in France in 2025, counted per different offence within a case. The separate VRS context concerns adults in ordinary households in metropolitan France, Martinique, Guadeloupe and Réunion, for events in 2024. The sources do not measure chromosomes.",
        "tags": [
          "domestic violence",
          "victims",
          "France",
          "recorded offences"
        ]
      }
    },
    "confidence": "forte",
    "lastChecked": "8 novembre 2026",
    "nuance": "Actualisation au bilan SSMSI publié le 5 novembre 2026 : figure 1 et méthode. Le champ couvre les 15 ans et plus ; les enregistrements augmentent de 5 % et 31 % portent sur des faits antérieurs à 2025. Cela ne suffit pas à mesurer l’évolution des violences réellement subies. Le taux de plainte de 13 % cité séparément provient de VRS 2025, pour des faits de 2024 chez les adultes en logement ordinaire des territoires couverts, tous sexes confondus. Il ne se rapporte pas aux 285 000 enregistrements. La méthode des taux de plainte a été révisée : l’ancienne mention « une victime sur six » n’est pas une base de comparaison directe. Ces données ne permettent pas de corriger la sous-déclaration séparément pour les femmes et les hommes."
  },
  {
    id: "femmes-perception-desavantage-hce-2025",
    side: "femmes",
    angle: "perception",
    domain: "Droits",
    title: "Perception du sexisme comme désavantage plus forte chez les femmes",
    metric: "54 % vs 42 %",
    summary:
      "Dans le rapport HCE 2026, fondé notamment sur le baromètre administré en novembre 2025, 54 % des femmes estiment qu'il est désavantageux d'être une femme dans la société actuelle, contre 42 % des hommes. Chez les 15-24 ans, cette perception atteint 75 % des jeunes femmes contre 42 % des jeunes hommes.",
    tags: ["sexisme", "perception", "jeunes", "France", "HCE"],
    source: {
      label: "Rapport 2026 sur l'état des lieux du sexisme en France",
      publisher: "Haut Conseil à l'Égalité",
      url: "https://www.haut-conseil-egalite.gouv.fr/sites/hce/files/2026-01/HCE-2026-STER-Rapport_Sexisme--v04.pdf",
      date: "données novembre 2025, publication 2026",
    },
    additionalSources: [
      {
        label: "Baromètre Sexisme - Vague 5",
        publisher: "Toluna Harris Interactive / DGCS / HCE",
        url: "https://www.haut-conseil-egalite.gouv.fr/sites/hce/files/2026-01/Rapport%20Toluna%20Harris%20-%20Barom%C3%A8tre%20sexisme%20Vague%205%20-%202025%20%28DGCS%20-%20HCE%29.pdf",
        date: "novembre 2025",
      },
    ],
    translations: {
      en: {
        title: "Women more often perceive sexism as a disadvantage",
        summary:
          "In the HCE 2026 report, based in part on the survey conducted in November 2025, 54% of women think it is disadvantageous to be a woman in today's society, compared with 42% of men. Among 15-24 year-olds, this perception reaches 75% of young women compared with 42% of young men.",
        nuance:
          "This is a perception indicator, not a complete measurement of every disadvantage experienced by women or men. It is useful because the gap is measured by sex and age in the same survey, but it does not identify causes on its own.",
        sourcePopulation:
          "Population measured by the source: people aged 15 and over in France, with men/women and age comparisons in the November 2025 HCE/Toluna Harris survey. The source does not measure chromosomes.",
        tags: ["sexism", "perception", "young people", "France", "HCE"],
      },
    },
    confidence: "forte",
    lastChecked: "21 juin 2026",
    nuance:
      "Il s'agit d'un indicateur de perception, pas d'une mesure complète de tous les désavantages vécus par les femmes ou les hommes. Il est utile parce que l'écart est mesuré par sexe et par âge dans la même enquête, mais il n'identifie pas à lui seul les causes.",
  },
  {
    id: "femmes-violences-sexuelles-transports-hce-2025",
    side: "femmes",
    domain: "Violences",
    title: "Femmes très majoritaires parmi les victimes de violences sexuelles dans les transports",
    metric: "91 % F (2024)",
    summary:
      "En 2024, 91 % des victimes de violences sexuelles enregistrées dans les transports en commun sont des femmes. Le bilan définitif Interstats compte 3 494 victimes en 2025, soit 3 % de plus en un an, mais sa synthèse ne publie pas de répartition par sexe pour 2025 : la proportion de 2024 ne doit donc pas être appliquée automatiquement à ce nouveau total.",
    tags: ["transports", "violences sexuelles", "victimes enregistrées", "France", "SSMSI"],
    source: {
      label: "Lettre n°23 - Les violences sexistes et sexuelles dans les transports en commun",
      publisher: "Observatoire national des violences faites aux femmes / Miprof",
      url: "https://arretonslesviolences.gouv.fr/sites/default/files/2025-03/Lettre%2023%20Observatoire%20national%20des%20violences%20faites%20aux%20femmes.pdf",
      date: "mars 2025, données 2024",
    },
    additionalSources: [
      {
        label: "La délinquance enregistrée dans les réseaux de transports en commun en 2025",
        publisher: "Ministère de l'Intérieur / Interstats",
        url: "https://www.interieur.gouv.fr/Interstats/Infractions-et-sentiment-d-insecurite/Delinquance-dans-les-transports/La-delinquance-enregistree-dans-les-reseaux-de-transports-en-commun-en-2025",
        date: "septembre 2026, données 2025",
      },
      {
        label: "Les victimes de vols et de violences dans les réseaux de transports en commun en 2019",
        publisher: "Insee / SSMSI",
        url: "https://www.insee.fr/fr/statistiques/5763595",
        date: "décembre 2021, données 2019",
      },
    ],
    translations: {
      en: {
        title: "Women are a very large majority of sexual violence victims on public transport",
        summary:
          "In 2024, women accounted for 91% of recorded victims of sexual violence on public transport. The final Interstats report counted 3,494 victims in 2025, up 3% in one year, but its summary does not publish a sex breakdown for 2025; the 2024 share should therefore not be applied automatically to the new total.",
        nuance:
          "The 91% share and the 2025 victim count refer to different years. Recorded data depends on reporting and police registration practices; survey-based victimization figures use a different method and should not be added to them.",
        sourcePopulation:
          "Population measured by the sources: victims of sexual violence on public transport recorded by the police and gendarmerie, with a women/men breakdown available for 2024. The sources do not measure chromosomes.",
        tags: ["transport", "sexual violence", "recorded victims", "France", "SSMSI"],
      },
    },
    confidence: "forte",
    lastChecked: "11 septembre 2026",
    nuance:
      "La proportion de 91 % et le total de victimes de 2025 ne portent pas sur la même année. Les données enregistrées dépendent du signalement et des pratiques d'enregistrement ; les enquêtes de victimation reposent sur une autre méthode et ne doivent pas leur être additionnées.",
  },
  {
    id: "femmes-sport-inegalites-hce-2025",
    side: "femmes",
    domain: "Revenus",
    title: "Sport : écarts de traitement, de revenus et de visibilité",
    metric: "226 M$ vs 1,9 Md$",
    summary:
      "Le HCE relève que 67 % de la population estime que les femmes ne sont pas traitées de manière équivalente dans le sport, et que 20 % des femmes disent en avoir personnellement fait l'expérience. Le rapport cite aussi un écart de rémunération de 23 % dans la branche sport en 2021, et un écart international très marqué entre les vingt athlètes féminines les mieux rémunérées en 2023 (226 millions de dollars) et le Top 20 masculin (1,9 milliard).",
    tags: ["sport", "revenus", "représentation", "France", "HCE"],
    source: {
      label: "Rapport 2026 sur l'état des lieux du sexisme en France",
      publisher: "Haut Conseil à l'Égalité",
      url: "https://www.haut-conseil-egalite.gouv.fr/sites/hce/files/2026-01/HCE-2026-STER-Rapport_Sexisme--v04.pdf",
      date: "données 2021-2025, publication 2026",
    },
    additionalSources: [
      {
        label: "Femmes et sport : bâtir des carrières, conquérir l'égalité",
        publisher: "Haut Conseil à l'Égalité",
        url: "https://www.haut-conseil-egalite.gouv.fr/sites/hce/files/2025-07/HCE-2025-RAPPORT-FEMMES-ET-SPORT-V3.pdf",
        date: "17 juillet 2025",
      },
    ],
    translations: {
      en: {
        title: "Sport: gaps in treatment, income and visibility",
        summary:
          "The HCE notes that 67% of the population think women are not treated equivalently in sport, and that 20% of women say they have personally experienced this. The report also cites a 23% wage gap in the sports branch in 2021, and a very large international gap between the top twenty paid female athletes in 2023 ($226 million) and the male Top 20 ($1.9 billion).",
        nuance:
          "Income and visibility gaps partly depend on audience levels, broadcasting rights, sponsorship, prize money, competition profitability and wider public demand; they therefore cannot, on their own, be attributed to direct discrimination or to individual responsibility of men. This market logic can produce different asymmetries across sectors. At the same time, demand can be shaped by media exposure, investment, broadcast slots, competition structure, sports narratives and cultural habits. This entry documents observed gaps and perceived-treatment indicators without isolating a single cause.",
        sourcePopulation:
          "Population measured by the sources: people surveyed in France about sport, women reporting personal experience, sports-sector wage data, and international elite athlete earnings. The sources do not measure chromosomes.",
        tags: ["sport", "income", "representation", "France", "HCE"],
      },
    },
    confidence: "forte",
    lastChecked: "21 juin 2026",
    nuance:
      "Les écarts de revenus et de visibilité dépendent en partie de l'audience, des droits de diffusion, du sponsoring, des primes, de la rentabilité des compétitions et plus largement de la demande du public; ils ne permettent donc pas, à eux seuls, d'attribuer l'écart à une discrimination directe ou à une responsabilité individuelle des hommes. Cette logique de marché peut produire des asymétries différentes selon les secteurs. En parallèle, la demande peut être façonnée par l'exposition médiatique, les investissements, les horaires de diffusion, la structuration des compétitions, les récits sportifs et les habitudes culturelles. Cette fiche documente des écarts observés et des indicateurs de traitement perçu, sans isoler une cause unique.",
  },
  {
    id: "femmes-cybersexisme-hce-2025",
    side: "femmes",
    domain: "Numérique",
    title: "Cybersexisme : victimes majoritairement féminines selon le HCE",
    metric: "84 %",
    summary:
      "Le rapport HCE présente le cybersexisme comme la première forme de discours de haine en ligne dans son champ, avec 84 % des victimes étant des femmes. La perception du phénomène progresse davantage chez les femmes, à 64 %, que chez les hommes, à 56 %.",
    tags: ["numérique", "cybersexisme", "haine en ligne", "France", "HCE"],
    source: {
      label: "Rapport 2026 sur l'état des lieux du sexisme en France",
      publisher: "Haut Conseil à l'Égalité",
      url: "https://www.haut-conseil-egalite.gouv.fr/sites/hce/files/2026-01/HCE-2026-STER-Rapport_Sexisme--v04.pdf",
      date: "données 2025, publication 2026",
    },
    translations: {
      en: {
        title: "Cybersexism: victims are mostly women according to the HCE",
        summary:
          "The HCE report presents cybersexism as the leading form of online hate speech in its scope, with women accounting for 84% of victims. Perception of the phenomenon is rising more among women, at 64%, than among men, at 56%.",
        nuance:
          "The source describes a specific category of online hate and victimization. It should not be generalized to every form of cyberviolence, online conflict or platform moderation dispute.",
        sourcePopulation:
          "Population measured by the source: victims and survey respondents in the HCE discussion of cybersexism and online hate. The source does not measure chromosomes.",
        tags: ["digital", "cybersexism", "online hate", "France", "HCE"],
      },
    },
    confidence: "forte",
    lastChecked: "21 juin 2026",
    nuance:
      "La source décrit une catégorie précise de haine en ligne et de victimation. Elle ne doit pas être généralisée à toutes les formes de cyberviolence, de conflit en ligne ou de contestation de la modération des plateformes.",
  },
  {
    id: "femmes-deepfakes-sexuels-hce-2025",
    side: "femmes",
    domain: "Numérique",
    title: "Deepfakes sexuels : contenus pornographiques visant surtout des femmes",
    metric: "99 %",
    summary:
      "Le rapport HCE indique que 96 % des contenus de deepfake ou hypertrucage à caractère sexuel sont des montages pornographiques, et que 99 % visent des femmes. Depuis la loi SREN de 2024, l'article 226-8-1 du code pénal sanctionne la diffusion non consentie d'un montage sexuel, avec une peine aggravée en cas de diffusion en ligne.",
    tags: ["numérique", "deepfake", "violences sexuelles", "droit pénal", "France"],
    source: {
      label: "Rapport 2026 sur l'état des lieux du sexisme en France",
      publisher: "Haut Conseil à l'Égalité",
      url: "https://www.haut-conseil-egalite.gouv.fr/sites/hce/files/2026-01/HCE-2026-STER-Rapport_Sexisme--v04.pdf",
      date: "publication 2026",
    },
    additionalSources: [
      {
        label: "Article 226-8-1 du code pénal",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049567458",
        date: "version en vigueur depuis 2024",
      },
    ],
    translations: {
      en: {
        title: "Sexual deepfakes: pornographic content mostly targeting women",
        summary:
          "The HCE report states that 96% of sexual deepfake or synthetic manipulation content consists of pornographic montages, and that 99% targets women. Since the 2024 SREN law, Article 226-8-1 of the French Criminal Code penalizes non-consensual dissemination of a sexual montage, with a higher penalty for online dissemination.",
        nuance:
          "The 99% figure concerns this specific category of sexual deepfake content. It does not describe all synthetic media or all online harms, and the legal note concerns French criminal law.",
        sourcePopulation:
          "Population measured by the sources: people targeted by sexual deepfake or synthetic manipulation content, and persons protected by French criminal law. The sources do not measure chromosomes.",
        tags: ["digital", "deepfake", "sexual violence", "criminal law", "France"],
      },
    },
    confidence: "forte",
    lastChecked: "21 juin 2026",
    nuance:
      "Le chiffre de 99 % concerne cette catégorie précise de contenus sexuels hypertruqués. Il ne décrit pas l'ensemble des médias synthétiques ni l'ensemble des atteintes en ligne, et le rappel juridique concerne le droit pénal français.",
  },
  {
    id: "femmes-inegalites-familiales-hce-2025",
    side: "femmes",
    domain: "Famille",
    title: "Famille : traitement inégal déclaré plus souvent par les femmes",
    metric: "51 % vs 22 %",
    summary:
      "Dans le baromètre cité par le HCE, 51 % des femmes déclarent avoir déjà été moins bien traitées dans leur vie de famille, contre 22 % des hommes. Le rapport indique aussi que 68 % des personnes interrogées jugent normal que les femmes interrompent plus longtemps leur activité après une naissance, 40 % qu'elles cessent de travailler pour s'occuper des enfants, et 40 % des femmes déclarent un déséquilibre dans les tâches ménagères.",
    tags: ["famille", "travail domestique", "parentalité", "France", "HCE"],
    source: {
      label: "Rapport 2026 sur l'état des lieux du sexisme en France",
      publisher: "Haut Conseil à l'Égalité",
      url: "https://www.haut-conseil-egalite.gouv.fr/sites/hce/files/2026-01/HCE-2026-STER-Rapport_Sexisme--v04.pdf",
      date: "données novembre 2025, publication 2026",
    },
    additionalSources: [
      {
        label: "Baromètre Sexisme - Vague 5",
        publisher: "Toluna Harris Interactive / DGCS / HCE",
        url: "https://www.haut-conseil-egalite.gouv.fr/sites/hce/files/2026-01/Rapport%20Toluna%20Harris%20-%20Barom%C3%A8tre%20sexisme%20Vague%205%20-%202025%20%28DGCS%20-%20HCE%29.pdf",
        date: "novembre 2025",
      },
    ],
    translations: {
      en: {
        title: "Family life: unequal treatment is reported more often by women",
        summary:
          "In the barometer cited by the HCE, 51% of women say they have already been treated worse in family life, compared with 22% of men. The report also states that 68% of respondents consider it normal for women to interrupt work longer after a birth, 40% think women should stop working to care for children, and 40% of women report an imbalance in household tasks.",
        nuance:
          "This entry mixes personal experience and opinion items, so it should be read as a family-norm asymmetry rather than as one single causal mechanism. Some family expectations also constrain men, notably through the financial provider role.",
        sourcePopulation:
          "Population measured by the source: people surveyed in France in the November 2025 HCE/Toluna Harris barometer, with women/men comparisons and opinion items. The source does not measure chromosomes.",
        tags: ["family", "domestic work", "parenting", "France", "HCE"],
      },
    },
    confidence: "forte",
    lastChecked: "21 juin 2026",
    nuance:
      "La fiche combine expériences personnelles et items d'opinion: elle doit donc être lue comme une asymétrie de normes familiales plutôt que comme un mécanisme causal unique. Certaines attentes familiales contraignent aussi les hommes, notamment à travers le rôle de pourvoyeur financier.",
  },
  {
    id: "femmes-vecu-situations-sexistes-hce-2025",
    side: "femmes",
    domain: "Violences",
    title: "Expériences sexistes déclarées par une large majorité de femmes",
    metric: "84 %",
    summary:
      "Le rapport HCE indique que 84 % des femmes ont déjà vécu au moins une situation sexiste. Il cite notamment le harcèlement dans l'espace public, les blagues ou commentaires sexistes, les sifflements ou interpellations à caractère sexuel, ainsi que des violences sexuelles ou pressions insistantes pour un rapport non désiré.",
    tags: ["sexisme", "harcèlement", "violences sexuelles", "France", "HCE"],
    source: {
      label: "Rapport 2026 sur l'état des lieux du sexisme en France",
      publisher: "Haut Conseil à l'Égalité",
      url: "https://www.haut-conseil-egalite.gouv.fr/sites/hce/files/2026-01/HCE-2026-STER-Rapport_Sexisme--v04.pdf",
      date: "données novembre 2025, publication 2026",
    },
    additionalSources: [
      {
        label: "Baromètre Sexisme - Vague 5",
        publisher: "Toluna Harris Interactive / DGCS / HCE",
        url: "https://www.haut-conseil-egalite.gouv.fr/sites/hce/files/2026-01/Rapport%20Toluna%20Harris%20-%20Barom%C3%A8tre%20sexisme%20Vague%205%20-%202025%20%28DGCS%20-%20HCE%29.pdf",
        date: "novembre 2025",
      },
    ],
    translations: {
      en: {
        title: "A large majority of women report sexist experiences",
        summary:
          "The HCE report states that 84% of women have experienced at least one sexist situation. It cites harassment in public space, sexist jokes or comments, sexual whistling or catcalling, as well as sexual violence or insistent pressure for unwanted sex.",
        nuance:
          "This is self-reported survey data. The listed situations cover very different levels of severity, so the 84% figure should not be collapsed into the most serious forms alone.",
        sourcePopulation:
          "Population measured by the source: women surveyed in France in the November 2025 HCE/Toluna Harris barometer. The source does not measure chromosomes.",
        tags: ["sexism", "harassment", "sexual violence", "France", "HCE"],
      },
    },
    confidence: "forte",
    lastChecked: "21 juin 2026",
    nuance:
      "Il s'agit de données déclaratives d'enquête. Les situations listées couvrent des niveaux de gravité très différents; le chiffre de 84 % ne doit donc pas être réduit aux seules formes les plus graves.",
  },
  {
    id: "femmes-assemblee-nationale-parite-2024",
    side: "femmes",
    domain: "Droits",
    title: "Assemblée nationale : part des députées en recul en 2024",
    metric: "36 %",
    summary:
      "Le rapport HCE indique que la part de femmes députées à l'Assemblée nationale est passée à 36 % après les élections législatives de 2024, contre 37 % en 2022 et 39 % en 2017.",
    tags: ["politique", "représentation", "parité", "France", "HCE"],
    source: {
      label: "Rapport 2026 sur l'état des lieux du sexisme en France",
      publisher: "Haut Conseil à l'Égalité",
      url: "https://www.haut-conseil-egalite.gouv.fr/sites/hce/files/2026-01/HCE-2026-STER-Rapport_Sexisme--v04.pdf",
      date: "données 2017-2024, publication 2026",
    },
    translations: {
      en: {
        title: "French National Assembly: women's share fell in 2024",
        summary:
          "The HCE report states that the share of women MPs in the French National Assembly fell to 36% after the 2024 legislative elections, compared with 37% in 2022 and 39% in 2017.",
        nuance:
          "This indicator concerns one institution and one electoral cycle. It documents representation, not the quality of parliamentary work or the positions held within the Assembly.",
        sourcePopulation:
          "Population measured by the source: women and men elected to the French National Assembly. The source does not measure chromosomes.",
        tags: ["politics", "representation", "parity", "France", "HCE"],
      },
    },
    confidence: "forte",
    lastChecked: "21 juin 2026",
    nuance:
      "L'indicateur concerne une institution et un cycle électoral précis. Il documente la représentation, pas la qualité du travail parlementaire ni la répartition des postes internes à l'Assemblée.",
  },
  {
    id: "femmes-ingenierie",
    side: "femmes",
    angle: "perception",
    domain: "Éducation",
    title: "Femmes moins présentes dans l'ingénierie malgré une réussite scolaire élevée",
    metric: "24 %",
    summary:
      "En 2023, les femmes représentent 24 % des ingénieurs en activité et 29 % des ingénieurs diplômés de l'année. Cette sous-représentation relève surtout de l'orientation: les filles réussissent globalement mieux plusieurs jalons scolaires, mais restent moins présentes dans les trajectoires scientifiques et techniques.",
    tags: ["éducation", "travail", "orientation", "sociétal"],
    source: {
      label: "Observatoire des Femmes Ingénieures 2025",
      publisher: "Femmes Ingénieures / IESF",
      url: "https://www.femmes-ingenieures.org/offres/file_inline_src/82/82_P_38037_690cc4ba6342f_33.pdf",
      date: "2025",
    },
    additionalSources: [
      {
        label:
          "Filles et garçons sur le chemin de l'égalité, de l'école à l'enseignement supérieur, édition 2024",
        publisher: "DEPP / Ministère de l'Éducation nationale",
        url: "https://www.education.gouv.fr/depp/filles-et-garcons-sur-le-chemin-de-l-egalite-de-l-ecole-l-enseignement-superieur-edition-2024-413799",
        date: "2024",
      },
      {
        label: "Les bourses sur critères sociaux (BCS)",
        publisher: "DREES",
        url: "https://drees.solidarites-sante.gouv.fr/sites/default/files/2025-12/MS2025%20-%20Fiche%2032%20-%20Les%20bourses%20sur%20crit%C3%A8res%20sociaux%20%28BCS%29.pdf",
        date: "2025",
      },
      {
        label: "Vers l'égalité femmes-hommes ? Chiffres clés 2022",
        publisher: "MESR / SIES",
        url: "https://www.enseignementsup-recherche.gouv.fr/sites/default/files/2022-03/esri---vers-l-galit-femmes-hommes---2022-17027.pdf",
        date: "2022",
      },
    ],
    confidence: "forte",
    lastChecked: "16 juin 2026",
    nuance:
      "La sous-représentation ne mesure pas à elle seule un désavantage subi ni une interdiction formelle. Les filles obtiennent de meilleurs résultats sur plusieurs indicateurs scolaires, notamment au DNB, au baccalauréat et dans l'accès au niveau master, mais pas uniformément en mathématiques. Les bourses sur critères sociaux dépendent des ressources et charges familiales: les femmes sont majoritaires parmi les bénéficiaires en général, mais l'écart femmes-hommes est faible ou nul en formation d'ingénieur selon les sources disponibles.",
  },
  {
    id: "femmes-separation-niveau-vie",
    side: "femmes",
    domain: "Famille",
    title: "Niveau de vie des femmes plus touché après séparation",
    metric: "-17 % vs -7 %",
    summary:
      "Dans l'étude Insee Occitanie, l'année de la séparation, le niveau de vie médian diminue de 17 % pour les femmes contre 7 % pour les hommes. L'écart reflète notamment la perte d'un niveau de vie de couple où les revenus du conjoint étaient mutualisés.",
    tags: ["famille", "revenus", "séparation", "sociétal"],
    source: {
      label:
        "Après une séparation, les femmes font face à davantage de difficultés que les hommes",
      publisher: "Insee",
      url: "https://www.insee.fr/fr/statistiques/8338430",
      date: "2025",
    },
    confidence: "moyenne",
    lastChecked: "3 juillet 2026",
    nuance:
      "L'Insee mesure le niveau de vie du ménage après séparation, pas un appauvrissement personnel au sens strict. Avant la séparation, le niveau de vie du foyer est calculé avec les revenus mis en commun; après la séparation, les revenus du conjoint ne bénéficient plus au nouveau ménage. L'Insee indique qu'avant rupture les femmes contribuent en moyenne à 36 % des revenus d'activité du ménage, leurs revenus d'activité étant souvent plus faibles que ceux de leur conjoint. L'autre facteur cité est la garde des enfants, plus souvent assumée par les mères, qui réduit le niveau de vie mesuré. Chez les femmes des ménages les plus modestes, une partie reprend ou augmente une activité: leur revenu d'activité individuel moyen passe de 607 à 707 euros l'année de la séparation, mais les autres revenus du ménage diminuent. Le champ reste l'Occitanie, pour des séparations observées entre 2014 et 2020; une fiche nationale serait préférable.",
  },
  {
    id: "femmes-discrimination-religieuse",
    side: "femmes",
    domain: "Religieux",
    title: "Étude de cas : candidate voilée discriminée à l'embauche en 2025",
    metric: "cas 2025",
    summary:
      "Le Défenseur des droits a constaté en 2025 une discrimination intersectionnelle directe liée aux convictions religieuses et au sexe dans un refus d'embauche visant une candidate portant le foulard.",
    tags: ["religieux", "travail", "juridique", "discrimination"],
    source: {
      label:
        "Décision 2025-069 relative à un refus d'embauche discriminatoire",
      publisher: "Défenseur des droits",
      url: "https://juridique.defenseurdesdroits.fr/doc_num.php?explnum_id=22735",
      date: "18 avril 2025",
    },
    confidence: "forte",
    lastChecked: "11 août 2026",
    nuance:
      "C'est une décision sur un cas précis. Elle sert d'exemple juridique sourcé, pas de mesure statistique générale.",
  },
  {
    id: "femmes-france-droit-vote-1944",
    side: "femmes",
    domain: "Droits",
    title: "Femmes privées du droit de vote en France jusqu'en 1944",
    metric: "1944/1945",
    summary:
      "En France, les femmes n'ont obtenu le droit de vote et d'éligibilité national qu'avec l'ordonnance du 21 avril 1944, avec un premier vote en 1945.",
    tags: ["droits", "France", "historique", "politique"],
    source: {
      label: "Histoire des droits des femmes",
      publisher: "Vie publique",
      url: "https://www.vie-publique.fr/eclairage/19590-histoire-des-droits-des-femmes-chronologie-de-la-revolution-nos-jours",
      date: "2024",
    },
    confidence: "forte",
    lastChecked: "15 juin 2026",
    nuance:
      "Cette fiche décrit une situation historique en France: elle ne décrit pas le droit actuel, mais explique une exclusion politique passée et documentée.",
  },
  {
    id: "femmes-france-compte-bancaire-travail-1965",
    side: "femmes",
    domain: "Droits",
    title: "Femmes mariées privées d'autonomie bancaire avant 1965",
    metric: "1965",
    summary:
      "Avant la loi du 13 juillet 1965, les femmes mariées en France étaient soumises à l'autorisation maritale pour ouvrir librement un compte, signer certains actes ou exercer une profession dans plusieurs situations.",
    tags: ["droits", "France", "historique", "autonomie économique"],
    source: {
      label: "La femme mariée avait le statut de mineure",
      publisher: "Gouvernement français",
      url: "https://www.info.gouv.fr/actualite/la-femme-mariee-avait-le-statut-de-mineure-au-meme-titre-que-les-enfants",
      date: "2025",
    },
    additionalSources: [
      {
        label: "Juillet 1965, la banque et les femmes",
        publisher: "BNP Paribas Histoire",
        url: "https://histoire.bnpparibas/temps-forts/juillet-1965-la-banque-et-les-femmes/",
        date: "2025",
      },
    ],
    confidence: "forte",
    lastChecked: "15 juin 2026",
    nuance:
      "Cette fiche décrit une règle abrogée en France. Le cas relève de l'historique du droit et non d'une contrainte contemporaine française.",
  },
  {
    id: "femmes-france-contraception-1967",
    side: "femmes",
    domain: "Santé",
    title: "Accès à la contraception restreint avant la loi Neuwirth",
    metric: "1920-1967",
    summary:
      "La loi du 31 juillet 1920 réprimait la propagande anticonceptionnelle. La loi Neuwirth du 28 décembre 1967 a abrogé ces interdictions et autorisé la fabrication, l'importation et la vente encadrée de produits, médicaments et objets contraceptifs, avec une application progressive les années suivantes.",
    tags: ["santé", "droits", "France", "historique", "contraception", "hommes"],
    source: {
      label: "Loi n° 67-1176 du 28 décembre 1967 relative à la régulation des naissances",
      publisher: "Légifrance",
      url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000880754",
      date: "1967",
    },
    additionalSources: [
      {
        label: "Loi du 31 juillet 1920 réprimant la provocation à l'avortement et à la propagande anticonceptionnelle",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000000683983",
        date: "1920",
      },
      {
        label: "L'évolution des droits des femmes en France : chronologie",
        publisher: "Vie publique",
        url: "https://www.vie-publique.fr/eclairage/19590-histoire-des-droits-des-femmes-chronologie-de-la-revolution-nos-jours",
        date: "2024",
      },
    ],
    confidence: "forte",
    lastChecked: "16 juin 2026",
    nuance:
      "Le droit visait la contraception en général: moyens contraceptifs pour les hommes, comme les préservatifs, et moyens contraceptifs pour les femmes. L'asymétrie classée ici côté femmes tient surtout au fait que la grossesse, l'accouchement, l'avortement clandestin et une grande partie des conséquences sociales ou médicales pèsent directement sur les femmes. Les hommes pouvaient aussi subir une paternité non prévue ou des obligations familiales, et les femmes pouvaient être abandonnées par le père; ces effets relèvent davantage des fiches famille, filiation et niveau de vie après séparation que de l'interdiction historique de la contraception elle-même.",
  },
  {
    id: "femmes-france-ivg-1975-1979",
    side: "femmes",
    domain: "Santé",
    title: "IVG pénalisée en France avant la loi Veil",
    metric: "1975/1979",
    summary:
      "La loi Veil du 17 janvier 1975 a dépénalisé l'IVG en France, avant une confirmation définitive par la loi du 31 décembre 1979.",
    tags: ["santé", "droits", "France", "historique"],
    source: {
      label: "Histoire des droits des femmes",
      publisher: "Vie publique",
      url: "https://www.vie-publique.fr/eclairage/19590-histoire-des-droits-des-femmes-chronologie-de-la-revolution-nos-jours",
      date: "2024",
    },
    confidence: "forte",
    lastChecked: "15 juin 2026",
    nuance:
      "Cette fiche décrit une situation historique en France. Elle aide à lire l'évolution du droit reproductif sans confondre passé français et contraintes actuelles ailleurs.",
  },
  {
    id: "femmes-violences-physiques-sexuelles-monde",
    side: "femmes",
    domain: "Violences",
    title: "Femmes exposées aux violences conjugales physiques ou sexuelles",
    metric: "1 sur 3",
    summary:
      "Les estimations OMS publiées en novembre 2025 évaluent à environ 840 millions le nombre de femmes ayant subi au cours de leur vie des violences physiques ou sexuelles d'un partenaire intime, ou des violences sexuelles d'un non-partenaire, soit près d'une femme sur trois. Dans le seul champ des violences sexuelles hors couple depuis l'âge de 15 ans, l'OMS estime 263 millions de femmes et de filles concernées, soit 8 %.",
    tags: ["violences", "santé", "monde", "prévention"],
    source: {
      label: "Le bilan est lourd : 840 millions de femmes sont victimes de violences conjugales ou sexuelles",
      publisher: "Organisation mondiale de la Santé",
      url: "https://www.who.int/fr/news/item/19-11-2025-lifetime-toll--840-million-women-faced-partner-or-sexual-violence",
      date: "19 novembre 2025",
    },
    additionalSources: [
      {
        label:
          "Measuring non-partner sexual violence against women: data availability, methodological issues and recommendations for good practice",
        publisher: "Organisation mondiale de la Santé",
        url: "https://www.who.int/publications/i/item/B09836",
        date: "24 août 2026",
      },
      {
        label:
          "New brief highlights gaps and recommendations for improving violence data on women",
        publisher: "Organisation mondiale de la Santé",
        url: "https://www.who.int/news/item/18-09-2026-new-brief-highlights-gaps-and-recommendations-for-improving-violence-data-on-women",
        date: "18 septembre 2026",
      },
      {
        label: "Violence against women prevalence estimates, 2023: global overview",
        publisher: "Organisation mondiale de la Santé",
        url: "https://www.who.int/publications/i/item/B09860",
        date: "31 juillet 2026",
      },
      {
        label: "Insécurité, victimation - France, portrait social",
        publisher: "Insee / SSMSI",
        url: "https://www.insee.fr/fr/statistiques/8242369?sommaire=8242421",
        date: "2024",
      },
      {
        label:
          "Violences conjugales enregistrées par les services de sécurité : quasi-stabilisation en 2024",
        publisher: "Ministère de l'Intérieur / SSMSI",
        url: "https://www.interieur.gouv.fr/actualites/communiques-de-presse/violences-conjugales-enregistrees-par-services-de-securite-quasi-stabilisation-en-2024",
        date: "2025",
      },
      {
        label:
          "Femicides in 2023: global estimates of intimate partner/family member femicides",
        publisher: "UN Women / UNODC",
        url: "https://www.unwomen.org/sites/default/files/2024-11/femicides-in-2023-global-estimates-of-intimate-partner-family-member-femicides-en.pdf",
        date: "2024",
      },
    ],
    translations: {
      en: {
        title: "Women exposed to physical or sexual intimate-partner violence",
        summary:
          "WHO estimates published in November 2025 indicate that around 840 million women have experienced physical or sexual violence by an intimate partner, or sexual violence by a non-partner, in their lifetime—nearly one woman in three. For non-partner sexual violence alone since age 15, WHO estimates 263 million women and girls, or 8%.",
        nuance:
          "This entry covers two separate scopes: the one-in-three estimate combines intimate-partner physical or sexual violence with non-partner sexual violence, while the 8% estimate concerns non-partner sexual violence since age 15 only. WHO warns that under-reporting, old or missing surveys, and differences in definitions and questions probably lead to underestimation. The new methodological brief does not provide a male rate produced with the same protocol, so no women-men comparison can be inferred from it.",
        sourcePopulation:
          "Population measured by the sources: women and girls aged 15 or over in WHO population-based surveys on intimate-partner violence and non-partner sexual violence. The sources do not measure chromosomes.",
        tags: ["violence", "health", "world", "prevention"],
      },
    },
    confidence: "forte",
    lastChecked: "20 septembre 2026",
    nuance:
      "Cette fiche rassemble deux périmètres distincts : l'estimation d'une femme sur trois combine violences physiques ou sexuelles du partenaire et violences sexuelles hors couple, tandis que le taux de 8 % porte uniquement sur les violences sexuelles hors couple depuis l'âge de 15 ans. L'OMS souligne que la sous-déclaration, l'ancienneté ou l'absence d'enquêtes et les différences de définition et de questionnaire conduisent probablement à sous-estimer la prévalence. La nouvelle note méthodologique ne publie pas de taux masculin construit avec le même protocole : elle ne permet donc pas de déduire une comparaison femmes-hommes.",
  },
  {
    id: "femmes-prison-victimisation-sexuelle-etats-unis",
    side: "femmes",
    domain: "Violences",
    title: "Détenues plus exposées à la victimisation sexuelle en prison",
    metric: "5,7 % vs 4,0 %",
    summary:
      "Dans les prisons d'État et fédérales américaines en 2023-2024, le Bureau of Justice Statistics estime que 5,7 % des détenues femmes ont rapporté une victimisation sexuelle sur les douze derniers mois ou depuis leur admission, contre 4,0 % des détenus hommes. L'écart vient surtout des faits entre détenus: 4,1 % des détenues déclarent une victimisation par une autre personne détenue, contre 2,2 % des détenus hommes.",
    tags: ["violences sexuelles", "prison", "États-Unis", "détention"],
    source: {
      label: "Sexual Victimization in Prisons Reported by Inmates, 2023-24",
      publisher: "Bureau of Justice Statistics",
      url: "https://bjs.ojp.gov/library/publications/sexual-victimization-prisons-reported-inmates-2023-24",
      date: "2025",
    },
    additionalSources: [
      {
        label: "Full report: Sexual Victimization in Prisons Reported by Inmates, 2023-24",
        publisher: "Bureau of Justice Statistics",
        url: "https://bjs.ojp.gov/document/svpri2324.pdf",
        date: "2025",
      },
    ],
    confidence: "forte",
    lastChecked: "16 juin 2026",
    nuance:
      "La donnée porte sur des taux déclarés aux États-Unis, pas sur le nombre absolu mondial de viols. Comme les hommes sont beaucoup plus nombreux en prison, les nombres absolus peuvent être plus élevés côté masculin. La catégorie BJS est plus large que le viol au sens pénal français et inclut aussi les faits impliquant le personnel; pour ces derniers, l'écart hommes/femmes n'est pas statistiquement significatif.",
  },
  {
    "id": "femmes-feminicides-monde-2024",
    "side": "femmes",
    "domain": "Violences",
    "title": "Femmes et filles tuées par des proches ou partenaires",
    "metric": "47 000",
    "summary": "Pour 2025, l’Office des Nations unies contre la drogue et le crime (ONUDC) et ONU Femmes estiment qu’environ 47 000 femmes et filles ont été tuées intentionnellement par un partenaire intime ou un membre de la famille dans le monde, sur quelque 78 000 victimes féminines d’homicide intentionnel. La fourchette d’incertitude est de 37 100 à 56 700. Le rapport de novembre 2026 classe ces homicides dans son périmètre statistique des féminicides, c’est-à-dire les homicides de femmes et filles liés au genre.",
    "tags": [
      "violences",
      "féminicides",
      "famille",
      "monde"
    ],
    "source": {
      "label": "Femicides in 2025: Global estimates of intimate partner/family member femicides — pages 7 et 13, méthode pages 20–22",
      "publisher": "ONUDC / ONU Femmes",
      "url": "https://www.unwomen.org/sites/default/files/2026-11/femicides-in-2025-global-estimates-of-intimate-partner-family-member-femicides-en.pdf",
      "date": "novembre 2026 ; estimations 2025"
    },
    "additionalSources": [
      {
        "label": "Femicides in 2024: global estimates of intimate partner/family member femicides — édition antérieure, données 2024",
        "publisher": "ONUDC / ONU Femmes",
        "url": "https://www.unwomen.org/sites/default/files/2025-11/femicides-in-2024-global-estimates-of-intimate-partner-family-member-femicides-en.pdf",
        "date": "novembre 2025 ; estimations 2024"
      },
      {
        "label": "Statistical framework for measuring the gender-related killing of women and girls — paragraphes 27–32",
        "publisher": "ONUDC / ONU Femmes",
        "url": "https://www.unodc.org/documents/data-and-analysis/statistics/Statistical_framework_femicide_2022.pdf",
        "date": "2022 ; cadre statistique"
      }
    ],
    "confidence": "moyenne",
    "lastChecked": "26 novembre 2026",
    "nuance": "Actualisation du 26 novembre 2026 : édition Femicides in 2025, pages 7 et 20–22. Le passage de 50 000 en 2024 à 47 000 en 2025 ne démontre pas une baisse : le rapport l’attribue largement à une meilleure disponibilité des données nationales. Les valeurs manquantes sont estimées ; la fourchette mesure l’incertitude liée à ce traitement et n’est pas un intervalle de confiance. Ce périmètre inclut partenaires actuels ou anciens et famille élargie, sans imposer un lieu de décès au domicile ni un auteur masculin. Il ne couvre pas tous les féminicides commis hors de ces relations ; les 78 000 homicides de femmes ne sont donc pas tous qualifiés de féminicides. Le classement statistique ne prouve pas un mobile identique dans chaque dossier. Dans le même rapport, les hommes et garçons représentent 81 % de toutes les victimes d’homicide ; les deux constats portent sur des périmètres différents.",
    "translations": {
      "en": {
        "title": "Women and girls killed by intimate partners or family members",
        "summary": "For 2025, UNODC and UN Women estimate that approximately 47,000 women and girls were intentionally killed by an intimate partner or family member worldwide, out of roughly 78,000 female victims of intentional homicide. The uncertainty range is 37,100–56,700. The November 2026 report includes these killings within its statistical definition of femicide, meaning gender-related killings of women and girls.",
        "nuance": "Updated on 26 November 2026 using Femicides in 2025, pages 7 and 20–22. The change from 50,000 in 2024 to 47,000 in 2025 does not demonstrate a decline: the report largely attributes it to improved national data availability. Missing values are estimated, and the range reflects uncertainty from that process rather than a confidence interval. The scope includes current or former partners and extended family; it does not require that the killing occurred at home or that the perpetrator was male. It excludes other femicides outside these relationships, and the 78,000 female homicides are not all classified as femicides. Statistical classification does not prove an identical motive in every case. In the same report, men and boys account for 81% of all homicide victims; the two findings concern different scopes.",
        "sourcePopulation": "Population measured by the source: women and girls of all ages in global estimates for 2025 of intentional killings by current or former intimate partners, family or household members. Statistical sex categories, without chromosome measurement.",
        "tags": [
          "violence",
          "femicide",
          "family",
          "world"
        ]
      }
    }
  },
  {
    id: "femmes-violences-sexuelles-conflits",
    side: "femmes",
    domain: "Conflits",
    title: "Femmes et filles visées par les violences sexuelles liées aux conflits",
    metric: "9 788",
    summary:
      "Le rapport 2026 du Secrétaire général de l'ONU sur les violences sexuelles liées aux conflits indique 9 788 cas vérifiés en 2025. L'ONU décrit ces violences comme des faits liés aux conflits, pouvant inclure viol, esclavage sexuel, prostitution forcée, grossesse forcée, avortement forcé, stérilisation forcée ou mariage forcé. Les femmes et les filles restent les principales personnes touchées, même si la définition couvre aussi les hommes et les garçons.",
    tags: [
      "femmes",
      "filles",
      "violences sexuelles",
      "conflits",
      "guerre",
      "terrorisme",
      "monde",
    ],
    source: {
      label: "Conflict-related sexual violence: report of the Secretary-General (S/2026/321)",
      publisher: "Nations unies",
      url: "https://docs.un.org/S/2026/321",
      date: "2026",
    },
    additionalSources: [
      {
        label: "Conflict-related Sexual Violence",
        publisher: "Nations unies - Peacekeeping",
        url: "https://peacekeeping.un.org/en/conflict-related-sexual-violence",
        date: "consulté 2026",
      },
      {
        label: "Percentage of women killed in war doubled in 2023: UN report",
        publisher: "Nations unies - Genève",
        url: "https://www.ungeneva.org/en/news-media/news/2024/10/99495/percentage-women-killed-war-doubled-2023-un-report",
        date: "2024",
      },
      {
        label:
          "7 October 2023 terrorist attacks in Israel: Council sanctions three entities over widespread sexual and gender-based violence",
        publisher: "Conseil de l'Union européenne",
        url: "https://www.consilium.europa.eu/en/press/press-releases/2024/04/12/7-october-2023-terrorist-attacks-in-israel-council-sanctions-three-entities-over-widespread-sexual-and-gender-based-violence/",
        date: "2024",
      },
      {
        label:
          "Nigeria. Les violences de Boko Haram contre les femmes et les filles exigent une réponse de toute urgence",
        publisher: "Amnesty International",
        url: "https://www.amnesty.org/fr/latest/news/2021/03/nigeria-boko-haram-brutality-against-women-and-girls-needs-urgent-response-new-research/",
        date: "2021",
      },
    ],
    confidence: "forte",
    lastChecked: "16 juin 2026",
    nuance:
      "La formule attribuée à Patrick Cammaert sur le danger d'être une femme plutôt qu'un soldat doit être lue comme une alerte politique, pas comme un ratio universel. Les morts directes au combat, les morts civiles, les violences sexuelles, la détention et le déplacement forcé ne se comparent pas avec un indicateur unique. Cette fiche documente un risque sexospécifique: dans certains conflits, des acteurs armés utilisent les violences sexuelles contre des femmes et des filles comme tactique de guerre, de terreur, de contrôle ou d'humiliation. Des hommes et des garçons peuvent aussi être victimes de violences sexuelles liées aux conflits, notamment en détention, et les cas vérifiés sous-estiment probablement l'ampleur réelle à cause de la stigmatisation, de l'insécurité et des difficultés d'accès aux victimes.",
  },
  {
    id: "femmes-homicides-mineurs-condamnations",
    side: "femmes",
    angle: "violence_exercée",
    domain: "Violences",
    title: "Entre 1996 et 2015, femmes majoritaires parmi les condamnés pour homicide volontaire sur mineur",
    metric: "70 %",
    summary:
      "L'ONDRP indique qu'entre 1996 et 2015, la Justice française a prononcé 325 condamnations pour homicide volontaire sur mineur de moins de 15 ans, dont 227 contre des femmes, soit 70 %. Le rapport interministériel de 2018 nuance le tableau intrafamilial: dans sa synthèse, pères et mères mis en cause sont à égalité dans les 45 dossiers étudiés, mais les néonaticides relèvent d'une situation particulière de mères accouchant seules.",
    tags: ["violences", "enfance", "condamnations", "France"],
    source: {
      label: "Les homicides volontaires sur mineur de 15 ans",
      publisher: "ONDRP / IHEMI",
      url: "https://www.ihemi.fr/sites/default/files/publications/files/2019-12/note_17_0.pdf",
      date: "2017",
    },
    additionalSources: [
      {
        label: "Mission sur les morts violentes d'enfants au sein des familles",
        publisher: "Ministère de la Justice",
        url: "https://www.justice.gouv.fr/sites/default/files/migrations/portail/art_pix/2018-044%20Rapport_Morts_violentes_enfants.pdf",
        date: "2018",
      },
      {
        label: "Pourquoi les meurtres d'enfants sont-ils majoritairement commis par des femmes ?",
        publisher: "20 Minutes",
        url: "https://www.20minutes.fr/societe/2158023-20171025-pourquoi-meurtres-enfants-majoritairement-commis-femmes",
        date: "2017",
      },
    ],
    confidence: "forte",
    lastChecked: "11 août 2026",
    nuance:
      "Le 70 % porte sur des condamnations pour homicide volontaire sur mineur de moins de 15 ans, pas sur tous les décès violents d'enfants ni sur toutes les mises en cause. Le rapport Justice rappelle que la qualification pénale évolue, que les chiffres de police et de justice ne couvrent pas exactement le même champ, et que les pères sont notamment cités pour les morts de nourrissons victimes du syndrome du bébé secoué.",
  },
  {
    "id": "femmes-violences-sexuelles-enfance",
    "side": "femmes",
    "domain": "Violences",
    "title": "Viols ou agressions sexuelles avant 18 ans : filles et femmes davantage concernées",
    "metric": "370 M+ F / 240–310 M H",
    "summary": "Dans ses estimations mondiales publiées en 2024, l’UNICEF indique que plus de 370 millions de filles et femmes vivantes ont subi un viol ou une agression sexuelle avant 18 ans, contre 240 à 310 millions de garçons et hommes. Ce sont des expériences subies pendant l’enfance, rapportées par des personnes de plusieurs générations ; pas des cas survenus en une seule année.",
    "nuance": "Revue du 17 novembre 2026 : ajout du résultat masculin publié par la même source, distinction des définitions et précision des limites. La mesure porte sur les violences sexuelles avec contact physique, dont les viols et agressions sexuelles ; elle exclut ici les violences sans contact, notamment en ligne ou verbales. Les données féminines proviennent principalement d’enquêtes nationales réalisées entre 2010 et 2022 dans 120 pays et territoires. Les lacunes sont plus importantes pour les garçons et hommes, dont les estimations recourent aussi à des méthodes indirectes. La fourchette masculine ne doit pas être présentée comme un intervalle de confiance à 95 % : la source ne la qualifie pas ainsi. Déclarations, mémoire, définitions et couverture des enquêtes limitent la comparaison ; aucun taux corrigé de sous-déclaration ni cause unique n’est calculé. Les annonces OMS du 17 novembre concernent la prévention et ne constituent pas une nouvelle mesure de prévalence. Confiance moyenne sur la précision de la comparaison, sans modifier le millésime 2024 des estimations.",
    "tags": [
      "violences sexuelles",
      "enfance",
      "filles et garçons",
      "estimations",
      "Monde",
      "UNICEF"
    ],
    "source": {
      "label": "Sexual violence — estimations mondiales UNICEF 2024, avec et sans contact, filles/femmes et garçons/hommes",
      "publisher": "UNICEF Data",
      "url": "https://data.unicef.org/topic/child-protection/violence/sexual-violence/",
      "date": "estimations publiées en 2024 ; consulté le 17 novembre 2026"
    },
    "additionalSources": [
      {
        "label": "Over 370 million girls and women globally subjected to rape or sexual assault as children — résultats masculins et notes méthodologiques",
        "publisher": "UNICEF",
        "url": "https://www.unicef.org/press-releases/over-370-million-girls-and-women-globally-subjected-rape-or-sexual-assault-children",
        "date": "octobre 2024"
      },
      {
        "label": "Governments make over 230 new pledges to prevent violence against children — engagements annoncés, pas nouveaux chiffres de prévalence",
        "publisher": "Organisation mondiale de la Santé",
        "url": "https://www.who.int/mongolia/news/detail-global/17-11-2026-governments-make-over-230-new-pledges-to-prevent-violence-against-children",
        "date": "17 novembre 2026"
      }
    ],
    "confidence": "moyenne",
    "lastChecked": "17 novembre 2026",
    "translations": {
      "en": {
        "title": "Rape or sexual assault before age 18: higher estimates among girls and women",
        "summary": "In its global estimates published in 2024, UNICEF reports that more than 370 million living girls and women experienced rape or sexual assault before age 18, compared with 240–310 million boys and men. These are childhood experiences across several generations, not incidents occurring in a single year.",
        "nuance": "Reviewed on 17 November 2026: added the male estimate from the same source, clarified definitions and limits. The indicator covers contact sexual violence, including rape and sexual assault; non-contact forms, such as online or verbal abuse, are excluded here. Female estimates mainly use national surveys conducted in 2010–2022 across 120 countries and areas. Gaps are greater for boys and men, for whom indirect methods are also used. The male range is not labelled a 95% confidence interval by the source and must not be presented as one. Reporting, recall, definitions and survey coverage limit comparison; no under-reporting correction or single cause is calculated. WHO’s 17 November announcement concerns prevention commitments, not a new prevalence measurement. Confidence is moderate for precision of the comparison; the estimates retain their 2024 reference edition.",
        "sourcePopulation": "Girls and women, and boys and men, alive at the time of UNICEF’s global estimates published in 2024, who experienced rape or sexual assault before age 18. Multiple generations; retrospective estimates, not annual incidence. Source sex categories; chromosomes are not measured.",
        "tags": [
          "sexual violence",
          "childhood",
          "girls and boys",
          "estimates",
          "World",
          "UNICEF"
        ]
      }
    }
  },
  {
    id: "femmes-mariage-enfants",
    side: "femmes",
    domain: "Droits",
    title: "Filles mariées pendant l'enfance",
    metric: "640 M",
    summary:
      "L'UNICEF estime qu'environ 640 millions de filles et femmes vivantes ont été mariées pendant l'enfance.",
    tags: ["droits", "enfance", "famille", "monde"],
    source: {
      label: "Is an end to child marriage within reach?",
      publisher: "UNICEF Data",
      url: "https://data.unicef.org/resources/is-an-end-to-child-marriage-within-reach/",
      date: "2023",
    },
    confidence: "forte",
    lastChecked: "15 juin 2026",
    nuance:
      "Le mariage d'enfants touche aussi des garçons, mais il affecte les filles à une échelle et avec des conséquences spécifiques majeures.",
  },
  {
    id: "femmes-pression-virginite-avant-mariage",
    side: "femmes",
    domain: "Autonomie",
    title: "Femmes ciblées par la norme de virginité avant mariage",
    metric: "filles/femmes",
    summary:
      "L'OMS, ONU Droits humains et ONU Femmes appellent à interdire les tests de virginité et soulignent que l'attente sociale imposant aux filles et aux femmes de rester vierges avant le mariage repose sur des stéréotypes de contrôle de la sexualité féminine. L'UNFPA classe les tests de virginité parmi les pratiques néfastes et violations des droits humains; des études sur les doubles standards sexuels montrent aussi que la sexualité prénuptiale masculine peut être jugée plus favorablement que la sexualité prénuptiale féminine dans certains contextes.",
    tags: ["autonomie corporelle", "sexualité", "virginité", "mariage", "monde"],
    source: {
      label: "United Nations agencies call for ban on virginity testing",
      publisher: "OMS",
      url: "https://www.who.int/news/item/17-10-2018-united-nations-agencies-call-for-ban-on-virginity-testing",
      date: "2018",
    },
    additionalSources: [
      {
        label: "Confronting the silent and endemic crisis of harmful practices",
        publisher: "UNFPA",
        url: "https://www.unfpa.org/press/confronting-silent-and-endemic-crisis-harmful-practices",
        date: "2020",
      },
      {
        label:
          "Contradicting perceptions of women's and men's sexuality: evidence of gender double standards in Türkiye",
        publisher: "Sexuality & Culture / Springer",
        url: "https://repository.bilkent.edu.tr/items/6a6cb5db-94c2-4256-a2c8-86cb43180c57",
        date: "2023",
      },
    ],
    confidence: "moyenne",
    lastChecked: "16 juin 2026",
    nuance:
      "Les sources ne mesurent pas toutes les sociétés ni tous les hommes, et elles ne couvrent pas toutes les formes de pression sexuelle. Les sources sur le nombre de partenaires sexuels ne concluent pas toutes à une pénalisation spécifiquement féminine; l'asymétrie la mieux documentée ici est l'attente de virginité prénuptiale et les pratiques de contrôle visant surtout les filles et les femmes.",
  },
  {
    id: "hommes-femmes-body-count-double-standard",
    side: "femmes",
    angle: "perception",
    domain: "Autonomie",
    title: "Nombre de partenaires sexuels passés : résultats variables selon les études",
    metric: "5 331",
    summary:
      "Une étude Scientific Reports menée dans 11 pays auprès de 5 331 participants trouve que l'envie d'envisager une relation longue baisse quand le nombre de partenaires sexuels passés augmente, mais que les différences entre évaluateurs femmes et hommes sont minimales et inconsistantes. À l'inverse, une méta-analyse de 99 études conclut que certaines mesures d'attentes et d'évaluations conservent un double standard traditionnel favorable aux hommes, tandis qu'une étude américaine par vignettes trouve même des évaluations plus négatives des hommes pour les mêmes historiques sexuels.",
    tags: ["femmes", "hommes", "sexualité", "body count", "double standard", "récit", "monde"],
    source: {
      label:
        "Sexual partner number and distribution over time affect long-term partner evaluation",
      publisher: "Scientific Reports",
      url: "https://www.nature.com/articles/s41598-025-12607-1",
      date: "2025",
    },
    additionalSources: [
      {
        label:
          "He is a Stud, She is a Slut! A Meta-Analysis on the Continued Existence of Sexual Double Standards",
        publisher: "Personality and Social Psychology Review / PubMed",
        url: "https://pubmed.ncbi.nlm.nih.gov/31880971/",
        date: "2020",
      },
      {
        label: "The Impact of Sexual History and Relationship Type on Social Perceptions",
        publisher: "Sexuality & Culture / Springer",
        url: "https://link.springer.com/article/10.1007/s12119-024-10246-8",
        date: "2024",
      },
      {
        label:
          "Sexual (Double) Standards Revisited: Similarities and Differences in the Societal Evaluation of Male and Female Sexuality",
        publisher: "Social Psychological and Personality Science",
        url: "https://journals.sagepub.com/doi/10.1177/19485506241237288",
        date: "2025",
      },
    ],
    confidence: "moyenne",
    lastChecked: "16 juin 2026",
    nuance:
      "Pour le nombre de partenaires passés, les résultats varient selon le protocole, le pays, le type de relation évaluée et la mesure utilisée. Certaines sources trouvent un double standard traditionnel, d'autres un effet surtout partagé, voire inversé. Les normes de pureté sexuelle visant les femmes sont documentées séparément dans la fiche sur la virginité avant mariage.",
  },
  {
    id: "hommes-femmes-peurs-consentement-sexuel",
    side: "hommes",
    angle: "perception",
    domain: "Justice",
    title: "Classement, fausse plainte et culpabilité : trois notions distinctes",
    metric: "69 % ≠ faux",
    summary:
      "En 2024, 69 % des personnes mises en cause pour viol ou agression sexuelle dans les affaires traitées par les parquets se trouvent dans des affaires non poursuivables; dans plus de 80 % de ces situations, l'infraction est jugée insuffisamment caractérisée. Cette décision ne prouve ni que la plainte était mensongère ni que les faits ont eu lieu. Les fausses accusations existent, mais leur fréquence ne peut pas être déduite du taux de classement.",
    tags: [
      "hommes",
      "femmes",
      "justice",
      "violences sexuelles",
      "fausses accusations",
      "récit",
      "présomption d'innocence",
      "France",
    ],
    source: {
      label: "Références Statistiques Justice 2025 - Les violences sexuelles",
      publisher: "Ministère de la Justice / SSER",
      url: "https://www.justice.gouv.fr/sites/default/files/2026-01/RSJ2025%20chapitre%2014.pdf",
      date: "données 2024, publication 2026",
    },
    additionalSources: [
      {
        label: "Article 427 du Code de procédure pénale",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037108959",
        date: "version en vigueur consultée le 11 août 2026",
      },
      {
        label: "Les règles générales d'un procès pénal",
        publisher: "Ministère de la Justice / Cour d'appel de Nancy",
        url: "https://www.cours-appel.justice.fr/nancy/les-regles-generales-dun-proces-penal",
        date: "2021",
      },
      {
        label: "False allegations of sexual assault: an analysis of ten years of reported cases",
        publisher: "Violence Against Women / PubMed",
        url: "https://pubmed.ncbi.nlm.nih.gov/21164210/",
        date: "2010",
      },
      {
        label: "Key facts about how the CPS prosecutes allegations of rape",
        publisher: "Crown Prosecution Service",
        url: "https://www.cps.gov.uk/index.php/publication/key-facts-about-how-CPS-prosecutes-allegations-rape",
        date: "consulté le 11 août 2026",
      },
    ],
    translations: {
      en: {
        title: "Case dismissal, false report and guilt are three different notions",
        summary:
          "In 2024, 69% of people named in rape or sexual-assault cases processed by French prosecutors were in non-prosecutable cases; in more than 80% of those situations, the offence was considered insufficiently established. This decision proves neither that the report was false nor that the alleged acts occurred. False reports exist, but their frequency cannot be inferred from dismissal rates.",
        nuance:
          "In French criminal proceedings, the suspect or defendant remains presumed innocent. Testimony is an admissible form of evidence, as are other forms of evidence, but the judge may rely only on material presented and contested during proceedings. An insufficiently established offence is not a statistical category for a proven lie. Conversely, under-reporting estimates do not show that every report is accurate. A 2010 study coded 8 of 136 reports as false in one institutional setting, while a UK prosecution count used a different denominator and method; neither supplies a general French rate.",
        sourcePopulation:
          "Population measured by the main source: people named in rape and sexual-assault cases processed by French prosecutors in 2024. Supplementary studies cover specific US and UK reporting or prosecution contexts. The sources do not measure chromosomes.",
        tags: ["men", "women", "justice", "sexual violence", "false reports", "presumption of innocence", "France"],
      },
    },
    confidence: "forte",
    lastChecked: "11 août 2026",
    nuance:
      "En matière pénale française, la personne suspectée ou poursuivie reste présumée innocente. Le témoignage est un mode de preuve possible, comme d'autres éléments, mais le juge ne peut se fonder que sur les preuves apportées et contradictoirement discutées. Une infraction insuffisamment caractérisée n'est pas une catégorie statistique de mensonge démontré. Réciproquement, la sous-déclaration ne prouve pas que chaque plainte est exacte. Une étude de 2010 a codé 8 signalements sur 136 comme faux dans un contexte institutionnel précis; un comptage britannique des poursuites pour fausse allégation utilise encore un autre dénominateur. Aucun de ces résultats ne fournit un taux général français.",
  },
  {
    id: "femmes-mutilations-genitales",
    side: "femmes",
    domain: "Autonomie",
    title: "Filles et femmes victimes de mutilations génitales",
    metric: "230 M+",
    summary:
      "L'UNICEF estime que plus de 230 millions de filles et femmes ont subi une mutilation génitale féminine.",
    tags: ["autonomie corporelle", "santé", "violences", "monde"],
    source: {
      label: "Female genital mutilation: a global concern",
      publisher: "UNICEF Data",
      url: "https://data.unicef.org/resources/female-genital-mutilation-a-global-concern-2024/",
      date: "2024",
    },
    confidence: "forte",
    lastChecked: "15 juin 2026",
    nuance:
      "Cette fiche documente une atteinte grave à l'intégrité corporelle. Les contextes culturels n'effacent pas l'enjeu de droits et de santé.",
  },
  {
    id: "femmes-preference-garcons",
    side: "femmes",
    domain: "Droits",
    title: "Filles manquantes liées à la préférence pour les fils",
    metric: "142 M",
    summary:
      "L'UNFPA estime qu'environ 142 millions de filles manquent à cause de la préférence pour les fils, de la sélection sexuelle et de formes de négligence.",
    tags: ["droits", "enfance", "discrimination", "monde"],
    source: {
      label: "Son preference",
      publisher: "UNFPA",
      url: "https://www.unfpa.org/son-preference",
      date: "2024",
    },
    confidence: "forte",
    lastChecked: "15 juin 2026",
    nuance:
      "Le chiffre renvoie à des déséquilibres démographiques et sociaux, pas à une caractéristique biologique des filles ou des garçons.",
  },
  {
    id: "femmes-afghanistan-education",
    side: "femmes",
    domain: "Éducation",
    title: "Adolescentes privées d'enseignement secondaire en Afghanistan",
    metric: "2,2 M",
    summary:
      "L'UNESCO indique qu'en Afghanistan, 2,2 millions d'adolescentes sont privées d'enseignement secondaire depuis les restrictions imposées par les autorités talibanes, qui inscrivent leurs politiques dans leur interprétation de la charia et d'un système islamique dit pur.",
    tags: ["éducation", "droits", "Afghanistan", "jeunesse", "religieux"],
    source: {
      label: "Afghanistan's education crisis threatens future of entire generation",
      publisher: "UNESCO",
      url: "https://www.unesco.org/en/articles/new-report-warns-afghanistans-education-crisis-threatens-future-entire-generation",
      date: "2024",
    },
    additionalSources: [
      {
        label: "UNAMA report on the PVPV law",
        publisher: "UNAMA",
        url: "https://unama.unmissions.org/sites/default/files/unama_pvpv_report_10_april_2025_english.pdf",
        date: "2025",
      },
    ],
    confidence: "forte",
    lastChecked: "16 juin 2026",
    nuance:
      "C'est un cas national extrême d'exclusion scolaire fondée sur le sexe. La cause documentée est institutionnelle et politico-religieuse: l'autorité talibane impose sa lecture de la charia. Il ne faut donc pas l'attribuer aux hommes comme sexe, ni la généraliser à tous les musulmans ou à tous les pays à majorité musulmane.",
  },
  {
    id: "femmes-mortalite-maternelle",
    side: "femmes",
    angle: "désavantage_subi",
    domain: "Santé",
    title: "Grossesse et accouchement : mortalité maternelle",
    metric: "197 / 100 000",
    summary:
      "La mortalité maternelle désigne les décès dus à une cause liée à la grossesse ou aggravée par elle ou sa prise en charge, pendant la grossesse, l'accouchement ou dans les 42 jours suivant la fin de la grossesse. En 2023, l'OMS et ses partenaires estiment environ 260 000 décès dans le monde, soit 197 décès maternels pour 100 000 naissances vivantes. La plupart sont évitables avec des soins adaptés.",
    tags: ["santé", "maternité", "grossesse", "accouchement", "mortalité maternelle", "décès", "monde"],
    source: {
      label: "Mortalité maternelle : bilan mondial de 2023",
      publisher: "Organisation mondiale de la Santé",
      url: "https://www.who.int/fr/news-room/fact-sheets/detail/maternal-mortality",
      date: "7 avril 2025, estimations pour 2023",
    },
    additionalSources: [
      {
        label: "Trends in maternal mortality 2000 to 2023 : estimations internationales",
        publisher: "OMS, UNICEF, UNFPA, Banque mondiale et UNDESA",
        url: "https://www.who.int/publications/i/item/9789240108462",
        date: "7 avril 2025, données 2000-2023",
      },
      {
        label: "Maternal mortality ratio (per 100 000 live births) : définition de l'indicateur",
        publisher: "Organisation mondiale de la Santé",
        url: "https://www.who.int/data/gho/indicator-metadata-registry/imr-details/26",
        date: "définition consultée le 7 octobre 2026",
      },
    ],
    confidence: "forte",
    lastChecked: "12 octobre 2026",
    nuance:
      "Revue du 12 octobre 2026 : ratio OMS pour 2023 et définition des 42 jours confirmés ; aucune estimation masculine ajoutée. Le risque obstétrical — lié à la grossesse et à l'accouchement — concerne la personne qui porte la grossesse ; devenir père n'expose pas à ce risque corporel. La source ne fournit pas de taux masculin comparable : aucun « 0 pour 100 000 » masculin ni ratio femmes/hommes n'est calculé. L'indicateur inclut des décès avant ou après l'accouchement, exclut les causes accidentelles ou sans lien avec la grossesse et les décès au-delà de 42 jours. Le dénominateur compte les naissances vivantes, pas toutes les grossesses ni toutes les femmes. Ce bilan mondial est une estimation, pas un décompte exhaustif ; le risque varie fortement selon les pays et l'accès aux soins. Vérification du 7 octobre 2026 : ajout du ratio, de sa définition et des limites de comparaison.",
    translations: {
      en: {
        title: "Pregnancy and childbirth: maternal mortality",
        summary:
          "Maternal mortality means deaths from a cause related to or aggravated by pregnancy or its management, during pregnancy, childbirth or within 42 days after pregnancy ends. In 2023, WHO and its partners estimate approximately 260,000 deaths worldwide, or 197 maternal deaths per 100,000 live births. Most are preventable with appropriate care.",
        nuance:
          "Reviewed on 12 October 2026: the WHO ratio for 2023 and 42-day definition were confirmed; no male estimate was added. Obstetric risk — related to pregnancy and childbirth — affects the person carrying the pregnancy; becoming a father does not expose someone to this bodily risk. The source provides no comparable male rate: no male zero per 100,000 or female-to-male ratio is calculated. The indicator includes deaths before or after childbirth, excludes accidental or unrelated causes and deaths beyond 42 days. Its denominator counts live births, not all pregnancies or all women. This global total is an estimate, not an exhaustive count; risk varies greatly by country and access to care. Checked on 7 October 2026: the ratio, its definition and comparison limits were added.",
        sourcePopulation:
          "Women with a maternal death worldwide in 2023, during pregnancy or within 42 days after its end; live births provide the denominator. The sources do not measure chromosomes or provide a comparable male population.",
        tags: ["health", "maternity", "pregnancy", "childbirth", "maternal mortality", "deaths", "world"],
      },
    },
  },
  {
    id: "femmes-sequelles-durables-accouchement",
    side: "femmes",
    angle: "désavantage_subi",
    domain: "Santé",
    title: "Problèmes de santé durables après l'accouchement",
    metric: "≥ 40 M / an",
    summary:
      "Une synthèse scientifique relayée par l'OMS en 2023 estime qu'au moins 40 millions de femmes par an pourraient connaître un problème de santé durable lié à l'accouchement. Les troubles étudiés persistent ou apparaissent au-delà de six semaines : douleurs, incontinence — fuites involontaires d'urine ou de selles — et difficultés de santé mentale, notamment.",
    tags: ["santé", "grossesse", "accouchement", "post-partum", "séquelles", "douleurs", "incontinence", "monde"],
    source: {
      label: "More than a third of women experience lasting health problems after childbirth : synthèse OMS",
      publisher: "Organisation mondiale de la Santé",
      url: "https://www.who.int/news/item/07-12-2023-more-than-a-third-of-women-experience-lasting-health-problems-after-childbirth",
      date: "7 décembre 2023",
    },
    additionalSources: [
      {
        label: "Neglected medium-term and long-term consequences of labour and childbirth : analyse systématique",
        publisher: "Vogel et al., The Lancet Global Health",
        url: "https://pubmed.ncbi.nlm.nih.gov/38070535/",
        date: "publication en ligne le 6 décembre 2023 ; volume de février 2024",
      },
    ],
    confidence: "moyenne",
    lastChecked: "12 octobre 2026",
    nuance:
      "Revue du 12 octobre 2026 : estimation OMS de 2023 et périmètre au-delà de six semaines confirmés dans Vogel et al. ; aucune prévalence mondiale représentative ni comparaison avec les pères disponible. Il s'agit d'un ordre de grandeur issu d'études hétérogènes, sans enquête mondiale représentative. Les troubles peuvent se cumuler : leurs prévalences ne s'additionnent pas. Leur durée et leur gravité varient ; « durable » ne signifie pas nécessairement permanent. L'estimation concerne les suites de l'accouchement, pas l'ensemble des maladies féminines, et ne mesure pas un taux comparatif chez les pères. Des symptômes comme la dépression existent aussi chez les hommes. La date 2023 est celle de la synthèse, pas d'un recensement annuel.",
    translations: {
      en: {
        title: "Lasting health problems after childbirth",
        summary:
          "A scientific review highlighted by WHO in 2023 estimates that at least 40 million women annually may experience a lasting health problem related to childbirth. The conditions studied persist or arise beyond six weeks: pain, incontinence — involuntary leakage of urine or stool — and mental health difficulties, among others.",
        nuance:
          "Reviewed on 12 October 2026: the 2023 WHO estimate and beyond-six-weeks scope were checked against Vogel et al.; no representative global prevalence or comparison with fathers is available. This is an approximate estimate drawn from heterogeneous studies, without a globally representative survey. Conditions may overlap, so their prevalence estimates cannot be added together. Duration and severity vary; lasting does not necessarily mean permanent. The estimate concerns consequences of childbirth, not all female diseases, and does not measure a comparative rate among fathers. Symptoms such as depression also occur in men. The year 2023 dates the review, not an annual census.",
        sourcePopulation:
          "Women studied after childbirth for conditions occurring or persisting beyond six weeks; populations and observation periods vary across studies. The sources do not measure chromosomes.",
        tags: ["health", "pregnancy", "childbirth", "postpartum", "lasting conditions", "pain", "incontinence", "world"],
      },
    },
  },
  {
    id: "femmes-contraception-besoins-non-couverts",
    side: "femmes",
    domain: "Santé",
    title: "Femmes sans contraception moderne malgré un besoin",
    metric: "259 M",
    summary:
      "En 2024, l'UNFPA estime qu'environ 259 millions de femmes et adolescentes voulaient éviter ou retarder une grossesse sans utiliser de contraception moderne fiable.",
    tags: ["santé", "contraception", "droits", "monde"],
    source: {
      label: "Family planning",
      publisher: "UNFPA",
      url: "https://www.unfpa.org/family-planning",
      date: "2024",
    },
    confidence: "forte",
    lastChecked: "15 juin 2026",
    nuance:
      "L'indicateur parle d'accès effectif à des moyens fiables, pas d'un choix uniforme des femmes concernées.",
  },
  {
    id: "femmes-iran-hijab-obligatoire",
    side: "femmes",
    domain: "Droits",
    title: "Femmes et filles soumises au hijab obligatoire en Iran",
    metric: "actuel",
    summary:
      "En Iran, la République islamique impose aux femmes et filles le hijab et un contrôle vestimentaire, avec des sanctions renforcées ou discutées dans les textes récents. Amnesty relie ces sanctions au droit iranien de la République islamique et à des obligations religieuses invoquées par l'État.",
    tags: ["droits", "Iran", "contrôle vestimentaire", "actuel", "religieux"],
    source: {
      label: "Iran: new compulsory veiling law intensifies oppression of women and girls",
      publisher: "Amnesty International",
      url: "https://www.amnesty.org/en/latest/news/2024/12/iran-new-compulsory-veiling-law-intensifies-oppression-of-women-and-girls/",
      date: "2024",
    },
    additionalSources: [
      {
        label: "Iran: Stop prosecuting women over dress code",
        publisher: "Human Rights Watch",
        url: "https://www.hrw.org/news/2018/02/24/iran-stop-prosecuting-women-over-dress-code",
        date: "2018",
      },
    ],
    confidence: "forte",
    lastChecked: "16 juin 2026",
    nuance:
      "La fiche concerne l'Iran comme régime théocratique et République islamique, pas les hommes comme sexe ni les musulmans en général. La cause documentée est politico-religieuse: l'État codifie et impose une interprétation religieuse du vêtement féminin. Les textes et modalités d'application doivent être suivis dans le temps.",
  },
  {
    id: "femmes-afghanistan-taliban-restrictions",
    side: "femmes",
    domain: "Droits",
    title: "Femmes afghanes exclues de pans entiers de la vie publique",
    metric: "2021+",
    summary:
      "Sous les autorités de facto talibanes, les femmes et filles subissent des restrictions sur l'éducation, le travail, la mobilité et la couverture du visage hors du domicile. UNAMA décrit ces règles comme liées à la volonté talibane d'imposer sa vision d'un système islamique et sa lecture de la charia.",
    tags: ["droits", "Afghanistan", "contrôle vestimentaire", "éducation", "religieux"],
    source: {
      label: "UNAMA report on the PVPV law",
      publisher: "UNAMA",
      url: "https://unama.unmissions.org/sites/default/files/unama_pvpv_report_10_april_2025_english.pdf",
      date: "2025",
    },
    additionalSources: [
      {
        label: "Afghanistan: focus on gender equality and women's rights",
        publisher: "ONU Femmes",
        url: "https://www.unwomen.org/en/articles/in-focus/afghanistan",
        date: "2026",
      },
    ],
    confidence: "forte",
    lastChecked: "16 juin 2026",
    nuance:
      "La fiche vise l'Afghanistan sous autorité talibane, pas les hommes comme sexe ni une religion ou une région entière. Les restrictions sont le produit d'un régime islamiste qui transforme une interprétation religieuse en normes d'État, appliquées par des institutions politiques et policières.",
  },
  {
    id: "femmes-arabie-saoudite-reformes-tutelle",
    side: "femmes",
    domain: "Droits",
    title: "Saoudiennes encore touchées par des restrictions de tutelle",
    metric: "2018/2019",
    summary:
      "L'Arabie saoudite a levé l'interdiction de conduire pour les femmes en 2018 et réformé en 2019 certaines restrictions de voyage pour les femmes de plus de 21 ans, mais des restrictions de tutelle persistent dans plusieurs domaines. HRW rappelle que le pays applique son interprétation de la charia comme droit national.",
    tags: ["droits", "Arabie saoudite", "partiellement réformé", "mobilité", "religieux"],
    source: {
      label: "Saudi Arabia: Important advances for Saudi women",
      publisher: "Human Rights Watch",
      url: "https://www.hrw.org/news/2019/08/02/saudi-arabia-important-advances-saudi-women",
      date: "2019",
    },
    additionalSources: [
      {
        label: "World Report 2021: Saudi Arabia",
        publisher: "Human Rights Watch",
        url: "https://www.hrw.org/world-report/2021/country-chapters/saudi-arabia",
        date: "2021",
      },
      {
        label: "Saudi Arabia: Law Enshrines Male Guardianship",
        publisher: "Human Rights Watch",
        url: "https://www.hrw.org/news/2023/03/08/saudi-arabia-law-enshrines-male-guardianship",
        date: "2023",
      },
      {
        label: "Saudi Arabia: New Personal Status Law Codifies Discrimination Against Women",
        publisher: "Amnesty International",
        url: "https://www.amnesty.org/en/wp-content/uploads/2024/01/MDE2364312023ENGLISH.pdf",
        date: "2023",
      },
    ],
    confidence: "forte",
    lastChecked: "16 juin 2026",
    nuance:
      "Le statut est partiellement réformé: ne pas présenter l'Arabie saoudite de 2026 comme identique à l'Iran ou à l'Afghanistan sans source actuelle précise. La cause documentée est un système juridique et politique qui incorpore une interprétation de la charia et de la tutelle masculine, pas une disposition naturelle des hommes comme sexe.",
  },
  {
    id: "femmes-etats-unis-dobbs-avortement",
    side: "femmes",
    domain: "Santé",
    title: "Américaines face à un accès à l'avortement très variable",
    metric: "2022+",
    summary:
      "Depuis Dobbs v. Jackson Women's Health Organization en 2022, les États américains peuvent interdire, restreindre ou protéger l'accès à l'avortement, ce qui rend l'accès très variable selon le lieu.",
    tags: ["santé", "droits", "États-Unis", "variable selon pays"],
    source: {
      label: "Dobbs v. Jackson Women's Health Organization",
      publisher: "Supreme Court of the United States",
      url: "https://www.supremecourt.gov/opinions/21pdf/19-1392_6j37.pdf",
      date: "2022",
    },
    additionalSources: [
      {
        label: "10 Things to Know About Abortion Access Since the Dobbs Decision",
        publisher: "KFF",
        url: "https://www.kff.org/womens-health-policy/10-things-to-know-about-abortion-access-since-the-dobbs-decision/",
        date: "2026",
      },
    ],
    confidence: "forte",
    lastChecked: "15 juin 2026",
    nuance:
      "Cette fiche est actuelle mais locale: elle décrit une variabilité entre États américains, pas une interdiction uniforme dans tous les États-Unis.",
  },
  {
    id: "femmes-canada-sterilisations-sans-consentement-autochtones",
    side: "femmes",
    domain: "Autonomie",
    title: "Femmes autochtones au Canada visées par des stérilisations sans consentement",
    metric: "1948-2025",
    summary:
      "Au Canada, des rapports parlementaires et documents fédéraux décrivent des stérilisations forcées ou contraintes touchant particulièrement des femmes autochtones. Une note de Health Canada évoquait en 2019 des litiges portant sur des cas allégués entre 1948 et le présent, et des travaux parlementaires rapportaient encore des incidents signalés en 2025.",
    tags: ["autonomie", "Canada", "santé", "consentement", "femmes autochtones"],
    source: {
      label: "The Scars that We Carry: Forced and Coerced Sterilization of Persons in Canada - Part II",
      publisher: "Standing Senate Committee on Human Rights",
      url: "https://publications.gc.ca/site/eng/9.913511/publication.html",
      date: "2022",
    },
    additionalSources: [
      {
        label: "Question Period Note: FORCED AND COERCED STERILIZATION",
        publisher: "Health Canada",
        url: "https://search.open.canada.ca/qpnotes/record/hc-sc%2CHC-2019-QP-00010",
        date: "2019",
      },
      {
        label: "Evidence No. 26 - Bill S-228 and forced or coerced sterilization",
        publisher: "Standing Committee on Indigenous and Northern Affairs",
        url: "https://publications.gc.ca/collections/collection_2026/parl/xc35-1/XC35-1-2-451-26-eng.pdf",
        date: "2026",
      },
    ],
    confidence: "forte",
    lastChecked: "25 juin 2026",
    nuance:
      "La fiche porte sur l'absence de consentement libre, préalable et éclairé dans des contextes médicaux, pas sur la stérilisation volontaire ni sur l'ensemble des politiques de contraception. Les travaux cités soulignent que d'autres groupes ont aussi été touchés, mais que les femmes autochtones reviennent de façon centrale dans les témoignages, les études parlementaires et les réponses publiques. Les sources documentent des signalements, enquêtes, litiges et témoignages, pas une mesure exhaustive de prévalence nationale.",
    translations: {
      en: {
        title: "Indigenous women in Canada targeted by non-consensual sterilizations",
        summary:
          "In Canada, parliamentary reports and federal documents describe forced or coerced sterilizations particularly affecting Indigenous women. A Health Canada note referred in 2019 to litigation over alleged cases between 1948 and the present, and parliamentary work still reported incidents raised in 2025.",
        nuance:
          "This entry concerns the absence of free, prior and informed consent in medical contexts, not voluntary sterilization or all contraception policies. The cited work notes that other groups were also affected, but Indigenous women are central in testimony, parliamentary studies and public responses. The sources document reports, investigations, litigation and testimony, not an exhaustive measure of national prevalence.",
        sourcePopulation: "Indigenous women and other persons affected by forced or coerced sterilization in Canada",
      },
    },
  },
  {
    id: "femmes-avortement-non-securise",
    side: "femmes",
    domain: "Santé",
    title: "Décès liés aux avortements non sécurisés",
    metric: "39 000/an",
    summary:
      "L'OMS indique que les avortements non sécurisés causent environ 39 000 décès par an et des millions d'hospitalisations évitables.",
    tags: ["santé", "droits", "mortalité", "monde"],
    source: {
      label: "Access to safe abortion critical for health of women and girls",
      publisher: "Organisation mondiale de la Santé",
      url: "https://www.who.int/news/item/09-03-2022-access-to-safe-abortion-critical-for-health-of-women-and-girls",
      date: "2022",
    },
    confidence: "forte",
    lastChecked: "15 juin 2026",
    nuance:
      "La fiche porte sur les conséquences sanitaires de l'absence d'accès sécurisé, indépendamment des débats juridiques et moraux nationaux.",
  },
  {
    id: "femmes-regles-cout-douleurs-ecole-sport",
    side: "femmes",
    domain: "Santé",
    title: "Règles : coût, douleurs et adaptations scolaires ou sportives",
    metric: "90 % / 40 %",
    summary:
      "En France, une étude relayée par l'Inserm indique qu'environ 90 % des femmes réglées de 18 à 49 ans déclarent des douleurs de règles et 40 % des douleurs modérées à sévères. Une synthèse 2024 sur activité physique et menstruations identifie aussi des barrières liées au cycle: douleur, inconfort, tabou, manque de connaissances, ressources insuffisantes et communication limitée avec les encadrants.",
    tags: ["santé", "règles", "douleur", "éducation", "sport", "coût", "France"],
    source: {
      label: "C'est normal d'avoir mal pendant les règles, vraiment ?",
      publisher: "Inserm",
      url: "https://presse.inserm.fr/canal-detox/cest-normal-davoir-mal-pendant-les-regles-vraiment/",
      date: "2023",
    },
    additionalSources: [
      {
        label: "28 mai 2026 : Journée mondiale de l'hygiène menstruelle",
        publisher: "Ministère chargé de l'Égalité entre les femmes et les hommes",
        url: "https://www.egalite-femmes-hommes.gouv.fr/28-mai-2026-journee-mondiale-de-lhygiene-menstruelle",
        date: "2026",
      },
      {
        label: "Combien les règles coûtent-elles dans la vie d'une femme ?",
        publisher: "Le Monde - Les Décodeurs",
        url: "https://www.lemonde.fr/les-decodeurs/article/2019/07/02/precarite-menstruelle-combien-coutent-ses-regles-dans-la-vie-d-une-femme_5484140_4355770.html",
        date: "2019",
      },
      {
        label: "Supporting women, girls and people who menstruate to participate in physical activity",
        publisher: "Health and Care Research Wales Evidence Centre / Cardiff University",
        url: "https://orca.cardiff.ac.uk/id/eprint/172396/1/Post-print_RES0035_HCRW-EC_Supporting%20people%20who%20menstruate_July%202024.pdf",
        date: "2024",
      },
      {
        label: "Omega-3 long chain polyunsaturated fatty acids as a potential treatment for reducing dysmenorrhoea pain",
        publisher: "Journal of Human Nutrition and Dietetics / PubMed",
        url: "https://pubmed.ncbi.nlm.nih.gov/37545015/",
        date: "2023",
      },
      {
        label: "Rapport d'information sur les menstruations",
        publisher: "Assemblée nationale",
        url: "https://www.assemblee-nationale.fr/dyn/15/rapports/ega/l15b2691_rapport-information",
        date: "2020",
      },
    ],
    confidence: "moyenne",
    lastChecked: "11 août 2026",
    nuance:
      "Le coût de 3 800 euros est une estimation basse fondée sur des hypothèses de cycle, de protections et d'antidouleurs; il varie selon les produits, le flux, l'âge des premières et dernières règles, les soins et les protections réutilisables. Toutes les personnes réglées ne ressentent pas les mêmes douleurs et le sport peut réduire certaines douleurs légères à modérées, mais les symptômes forts ne doivent pas être banalisés. Les pistes nutritionnelles, comme les oméga-3 ou une alimentation moins inflammatoire, existent dans la littérature mais ne remplacent pas l'accès à l'information, aux protections, à des aménagements raisonnables et à un avis médical en cas de douleurs importantes.",
  },
  {
    id: "femmes-endometriose",
    side: "femmes",
    domain: "Santé",
    title: "Femmes et filles massivement touchées par l'endométriose",
    metric: "190 M",
    summary:
      "L'OMS estime que l'endométriose touche environ 190 millions de femmes et filles en âge de procréer.",
    tags: ["santé", "douleur", "diagnostic", "monde"],
    source: {
      label: "Endometriosis",
      publisher: "Organisation mondiale de la Santé",
      url: "https://www.who.int/news-room/fact-sheets/detail/endometriosis",
      date: "2023",
    },
    confidence: "forte",
    lastChecked: "15 juin 2026",
    nuance:
      "L'endométriose est souvent diagnostiquée tardivement. Le chiffre ne couvre pas toute l'expérience des douleurs et pertes de qualité de vie.",
  },
  {
    id: "femmes-arret-cardiaque-defibrillation-temoins",
    side: "femmes",
    domain: "Santé",
    title: "Femmes moins susceptibles de recevoir un défibrillateur posé par un témoin",
    metric: "OR 0,79",
    summary:
      "Une méta-analyse de 2025 réunissant 15 cohortes et 499 854 arrêts cardiaques associe le sexe féminin à une probabilité plus faible d'application des électrodes d'un défibrillateur automatisé externe par un témoin: OR 0,79, avec un niveau de certitude modéré.",
    tags: ["santé", "arrêt cardiaque", "RCP", "défibrillateur", "secours", "femmes"],
    source: {
      label: "Association between bystander cardiopulmonary resuscitation initiation and patient's sex",
      publisher: "Resuscitation Plus / PubMed Central",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11952001/",
      date: "2025",
    },
    additionalSources: [
      {
        label: "Gender Disparities Among Adult Recipients of Bystander Cardiopulmonary Resuscitation in the Public",
        publisher: "Circulation: Cardiovascular Quality and Outcomes / PubMed",
        url: "https://pubmed.ncbi.nlm.nih.gov/30354377/",
        date: "2018",
      },
      {
        label: "Examining the Impact of Layperson Rescuer Gender on the Receipt of Bystander CPR for Women",
        publisher: "PubMed",
        url: "https://pubmed.ncbi.nlm.nih.gov/38533649/",
        date: "2024",
      },
    ],
    translations: {
      en: {
        title: "Women are less likely to have defibrillator pads applied by a bystander",
        summary:
          "A 2025 meta-analysis of 15 cohorts and 499,854 cardiac arrests associated female sex with lower odds of automated external-defibrillator pad application by a bystander: OR 0.79, with moderate-certainty evidence.",
        nuance:
          "Evidence on CPR initiation itself was highly heterogeneous and of very low certainty. A 2018 public-location cohort found CPR for 39% of women and 45% of men, but nearly equal rates in private settings. A 2024 survey measured what respondents believed might explain hesitation, including fear of inappropriate touching or an accusation; it did not count complaints or prove actual rescuers' motives. No credible prevalence of sexual-assault complaints after CPR was identified.",
        sourcePopulation:
          "Population measured by the main source: adults experiencing out-of-hospital cardiac arrest in 15 observational cohorts. The sources classify patients as female or male and do not measure chromosomes.",
        tags: ["health", "cardiac arrest", "CPR", "defibrillator", "emergency care", "women"],
      },
    },
    confidence: "forte",
    lastChecked: "11 août 2026",
    nuance:
      "Les résultats sur le déclenchement de la RCP elle-même sont très hétérogènes et de très faible certitude. Une cohorte de 2018 trouvait 39 % de RCP pour les femmes contre 45 % pour les hommes dans les lieux publics, mais des taux presque identiques en privé. Une enquête de 2024 mesure les raisons que le public imagine, dont la peur d'un contact inapproprié ou d'une accusation; elle ne recense pas des plaintes et ne prouve pas les motivations réelles des sauveteurs. Aucune fréquence crédible de plaintes pour agression sexuelle après RCP n'a été identifiée.",
  },
  {
    id: "femmes-risque-blessure-choc-routier",
    side: "femmes",
    domain: "Santé",
    title: "À choc routier comparable, certains risques de blessure restent plus élevés pour les femmes",
    metric: "26 % des modèles",
    summary:
      "Dans une étude publiée en 2026, la NHTSA observe un risque féminin significativement plus élevé dans 26 % des 150 modèles de blessures analysés, plus souvent pour des blessures modérées. L'agence poursuit le développement de mannequins féminins plus représentatifs.",
    tags: ["santé", "sécurité routière", "blessures", "véhicules", "États-Unis", "femmes"],
    source: {
      label: "NHTSA Study Affirms Need for Female Crash Test Dummy",
      publisher: "National Highway Traffic Safety Administration",
      url: "https://www.nhtsa.gov/press-releases/nhtsa-study-affirms-need-female-crash-test-dummy-approved-by-trump-administration",
      date: "8 janvier 2026",
    },
    additionalSources: [
      {
        label: "Report to Congress: Progress on THOR-05F, WorldSID-05F and Female Crash Safety Research",
        publisher: "National Highway Traffic Safety Administration",
        url: "https://www.nhtsa.gov/document/report-congress-progress-thor-05f-worldsid-05f-and-female-crash-safety-research",
        date: "2026",
      },
    ],
    translations: {
      en: {
        title: "In comparable road crashes, some injury risks remain higher for women",
        summary:
          "In research published in 2026, NHTSA found a significantly higher female risk in 26% of 150 injury models, more often for moderate injuries. The agency is continuing the development of more representative female crash-test dummies.",
        nuance:
          "This result does not mean women suffer more road deaths overall: men remain the majority of road fatalities because exposure and behaviour differ. The comparison examines occupants in more comparable crash configurations. Many serious-injury differences were not statistically significant, and the female-male fatality gap has narrowed sharply in newer vehicles.",
        sourcePopulation:
          "Population measured by the source: female and male motor-vehicle occupants included in US crash databases and injury-risk models. The source does not measure chromosomes.",
        tags: ["health", "road safety", "injury", "vehicles", "United States", "women"],
      },
    },
    confidence: "forte",
    lastChecked: "11 août 2026",
    nuance:
      "Ce résultat ne signifie pas que les femmes meurent davantage sur la route au total: les hommes restent majoritaires parmi les décès routiers, notamment en raison de différences d'exposition et de comportements. La comparaison porte sur des occupants placés dans des configurations de choc plus comparables. Beaucoup d'écarts de blessures graves ne sont pas significatifs et l'écart de mortalité femmes-hommes s'est fortement réduit dans les véhicules récents.",
  },
  {
    id: "femmes-menopause-soins",
    side: "femmes",
    domain: "Santé",
    title: "Information et accès aux soins liés à la ménopause encore insuffisants",
    metric: "accès inégal",
    summary:
      "L'OMS souligne que la ménopause peut affecter le bien-être physique, émotionnel, mental et social, tandis que l'information, la formation des soignants et l'accès à des services de qualité restent insuffisants dans de nombreux pays.",
    tags: ["santé", "ménopause", "prévention", "soins", "femmes"],
    source: {
      label: "Menopause fact sheet",
      publisher: "Organisation mondiale de la Santé",
      url: "https://www.who.int/news-room/fact-sheets/detail/menopause",
      date: "2024",
    },
    confidence: "forte",
    lastChecked: "11 août 2026",
    nuance:
      "La fiche porte uniquement sur les besoins liés à la ménopause; elle ne compare pas l'ensemble du recours aux soins entre femmes et hommes. L'OMS ne fournit pas ici un taux mondial unique d'accès insuffisant, car les services et les besoins varient fortement selon les pays et les personnes.",
  },
  {
    id: "femmes-soin-non-remunere-emploi",
    side: "femmes",
    domain: "Travail",
    title: "Femmes tenues hors de l'emploi par le soin non rémunéré",
    metric: "708 M",
    summary:
      "L'OIT estime que 708 millions de femmes sont hors du marché du travail à cause de responsabilités de soin non rémunérées.",
    tags: ["travail", "famille", "soin", "monde"],
    source: {
      label: "Unpaid care work prevents 708 million women from participating in labour market",
      publisher: "Organisation internationale du Travail",
      url: "https://www.ilo.org/resource/news/unpaid-care-work-prevents-708-million-women-participating-labour-market",
      date: "2024",
    },
    confidence: "forte",
    lastChecked: "15 juin 2026",
    nuance:
      "Le soin non rémunéré a une valeur sociale réelle. L'enjeu est sa répartition, sa reconnaissance et son impact sur l'autonomie économique.",
  },
  {
    id: "femmes-charge-domestique-soin",
    side: "femmes",
    domain: "Famille",
    title: "Femmes assumant beaucoup plus de soin non rémunéré",
    metric: "2,5x",
    summary:
      "ONU Femmes indique que les femmes et les filles passent plus de 2,5 fois plus de temps que les hommes au travail de soin non rémunéré.",
    tags: ["famille", "travail", "soin", "monde"],
    source: {
      label: "Care: a critical investment for gender equality",
      publisher: "ONU Femmes",
      url: "https://www.unwomen.org/en/news-stories/statement/2024/10/care-a-critical-investment-for-gender-equality-and-the-rights-of-women-and-girls",
      date: "2024",
    },
    confidence: "forte",
    lastChecked: "15 juin 2026",
    nuance:
      "Le temps domestique varie selon les ménages et les pays. L'indicateur rend visible une charge souvent absente des revenus monétaires.",
  },
  {
    id: "femmes-droits-economiques-monde",
    side: "femmes",
    domain: "Droits",
    title: "Femmes privées d'une égalité complète de droits économiques",
    metric: "2/3",
    summary:
      "Selon Women, Business and the Law 2026, fondé sur des lois et politiques en vigueur jusqu'au 1er octobre 2025 dans 190 économies, les femmes n'ont encore qu'environ deux tiers des droits économiques des hommes et moins de 4 % vivent dans des économies proches de l'égalité juridique complète.",
    tags: ["droits", "économie", "travail", "monde"],
    source: {
      label: "Women, Business and the Law 2026",
      publisher: "Banque mondiale",
      url: "https://wbl.worldbank.org/en/publications/flagship-report",
      date: "2026",
    },
    additionalSources: [
      {
        label:
          "Women's Economic-Opportunity Laws Only Half-Enforced Globally",
        publisher: "Banque mondiale",
        url: "https://www.worldbank.org/en/news/press-release/2026/02/24/women-s-economic-opportunity-laws-only-half-enforced-globally",
        date: "2026",
      },
    ],
    confidence: "forte",
    lastChecked: "7 juillet 2026",
    nuance:
      "La mesure porte sur des indicateurs juridiques comparés entre 190 économies et sur des lois et politiques en vigueur au 1er octobre 2025. Le rapport distingue les droits formels, les cadres de soutien et les perceptions d'application; il ne mesure pas directement tous les revenus réels ni toutes les pratiques locales de terrain.",
  },
  {
    id: "femmes-representation-politique-monde",
    side: "femmes",
    domain: "Droits",
    title: "Femmes sous-représentées dans le pouvoir politique mondial",
    metric: "27,5 %",
    summary:
      "En 2026, les femmes occupent 27,5 % des sièges parlementaires mondiaux et environ un pays sur sept est dirigé par une femme.",
    tags: ["droits", "politique", "représentation", "monde"],
    source: {
      label: "Only 1 in 7 countries is led by a woman",
      publisher: "ONU Femmes",
      url: "https://www.unwomen.org/en/news-stories/press-release/2026/03/only-1-in-7-countries-is-led-by-a-woman-as-global-political-power-remains-dominated-by-men",
      date: "2026",
    },
    confidence: "forte",
    lastChecked: "15 juin 2026",
    nuance:
      "La représentation politique ne suffit pas à mesurer l'égalité, mais elle influence les priorités publiques et la visibilité des enjeux.",
  },
  {
    id: "femmes-dirigeantes-paix-essentialisme",
    side: "femmes",
    angle: "perception",
    domain: "Conflits",
    title: "Dirigeantes femmes : le pouvoir n'implique pas automatiquement la paix",
    metric: "+27 %",
    summary:
      "Une étude NBER sur des monarchies européennes de 1480 à 1913 estime que les États gouvernés par des reines étaient 27 % plus susceptibles de participer à des guerres interétatiques que ceux gouvernés par des rois. Des exemples comme Catherine de Médicis lors de la Saint-Barthélemy ou Ranavalona I à Madagascar rappellent aussi que des femmes au pouvoir ont pu être associées à des violences politiques.",
    tags: ["conflits", "pouvoir", "récit", "historique"],
    source: {
      label: "Queens: Working Paper 23337",
      publisher: "NBER",
      url: "https://www.nber.org/system/files/working_papers/w23337/w23337.pdf",
      date: "2017",
    },
    additionalSources: [
      {
        label: "Massacre of St. Bartholomew's Day",
        publisher: "Britannica",
        url: "https://www.britannica.com/event/Massacre-of-Saint-Bartholomews-Day",
        date: "consulté 2026",
      },
      {
        label: "Ranavalona I",
        publisher: "Britannica",
        url: "https://www.britannica.com/biography/Ranavalona-I",
        date: "consulté 2026",
      },
      {
        label: "Operation Blue Star",
        publisher: "Britannica",
        url: "https://www.britannica.com/topic/Operation-Blue-Star",
        date: "2024",
      },
    ],
    confidence: "moyenne",
    lastChecked: "16 juin 2026",
    nuance:
      "La fiche compare des cas de pouvoir politique féminin à des épisodes de guerre ou de violence politique. Les résultats historiques européens ne se transposent pas mécaniquement aux démocraties contemporaines, et les responsabilités individuelles doivent être lues dans leur contexte institutionnel.",
  },
  {
    id: "femmes-troubles-anxieux-monde-2021",
    side: "femmes",
    domain: "Santé",
    title: "Femmes majoritaires parmi les personnes vivant avec un trouble anxieux",
    metric: "63,3 %",
    summary:
      "Dans les estimations mondiales 2021 reprises par l'OMS, les personnes de sexe féminin représentent 63,3 % des personnes vivant avec un trouble anxieux, contre 36,7 % pour les personnes de sexe masculin. Il s'agit d'une répartition des cas, pas d'un taux de prévalence au sein de chaque sexe.",
    tags: ["santé mentale", "troubles anxieux", "prévalence", "monde", "OMS"],
    source: {
      label: "World mental health today: latest data",
      publisher: "Organisation mondiale de la Santé",
      url: "https://www.who.int/publications/b/80640",
      date: "2 septembre 2025, estimations 2021",
    },
    additionalSources: [
      {
        label: "Anxiety disorders",
        publisher: "Organisation mondiale de la Santé",
        url: "https://www.who.int/news-room/fact-sheets/detail/anxiety-disorders",
        date: "15 septembre 2026, estimations 2023",
      },
      {
        label: "2023 Global Burden of Disease Results Tool",
        publisher: "Institute for Health Metrics and Evaluation",
        url: "https://vizhub.healthdata.org/gbd-results/",
        date: "2024",
      },
    ],
    translations: {
      en: {
        title: "Females make up the majority of people living with anxiety disorders",
        summary:
          "In the 2021 global estimates reported by WHO, females account for 63.3% of people living with an anxiety disorder, compared with 36.7% for males. This is the distribution of cases, not a prevalence rate within each sex.",
        nuance:
          "These are modelled global estimates. The 63.3% share refers to 2021 and must not be applied mechanically to WHO's estimate of 470 million cases in 2023. The sources do not establish one cause for the sex difference and do not describe every country or age group in the same way.",
        sourcePopulation:
          "Population measured by the source: people worldwide estimated to be living with an anxiety disorder in 2021, classified as female or male in the underlying data. The source does not measure chromosomes.",
        tags: ["mental health", "anxiety disorders", "prevalence", "world", "WHO"],
      },
    },
    confidence: "forte",
    lastChecked: "16 septembre 2026",
    nuance:
      "Il s'agit d'estimations mondiales modélisées. La part de 63,3 % porte sur 2021 et ne doit pas être appliquée mécaniquement à l'estimation OMS de 470 millions de cas en 2023. Les sources n'établissent pas une cause unique à l'écart selon le sexe et ne décrivent pas chaque pays ou groupe d'âge de façon identique.",
  },
  {
    id: "femmes-medecins-liberaux-revenu-france-2021",
    side: "femmes",
    domain: "Revenus",
    title: "Revenu d'activité moyen plus faible pour les femmes médecins libérales",
    metric: "90 000 € vs 148 000 €",
    summary:
      "En France en 2021, la DREES mesure un revenu d'activité annuel moyen de 90 000 euros pour les femmes médecins ayant une activité libérale, contre 148 000 euros pour les hommes sur le même champ. Il s'agit d'un écart brut entre moyennes, non ajusté du temps de travail, de la spécialité, de l'ancienneté, du secteur ou du lieu d'exercice.",
    tags: ["revenus", "médecins libéraux", "santé", "travail", "France", "DREES"],
    source: {
      label: "Revenu des médecins libéraux : une légère hausse entre 2017 et 2021, avec de fortes disparités selon la spécialité et l'ancienneté dans l'installation",
      publisher: "DREES",
      url: "https://drees.solidarites-sante.gouv.fr/publications-communique-de-presse/etudes-et-resultats/241220_ER_revenu-des-medecins-liberaux",
      date: "20 décembre 2024, données 2021",
    },
    additionalSources: [
      {
        label: "Les changements de profil des médecins libéraux ont modéré la hausse de leur revenu moyen entre 2017 et 2021",
        publisher: "DREES",
        url: "https://drees.solidarites-sante.gouv.fr/publications-communique-de-presse/etudes-et-resultats/260915_Structure-d%C3%A9mographique-et-revenu-des-m%C3%A9decins-lib%C3%A9raux",
        date: "15 septembre 2026",
      },
      {
        label: "Les revenus libéraux et salariés des médecins ayant une activité libérale en France en 2021",
        publisher: "DREES",
        url: "https://drees.solidarites-sante.gouv.fr/communique-de-presse-jeux-de-donnees/jeux-de-donnees/les-revenus-liberaux-et-salaries-des-medecins",
        date: "20 décembre 2024",
      },
      {
        label: "Les médecins généralistes libéraux travaillent en moyenne 46 heures par semaine en 2025",
        publisher: "DREES",
        url: "https://www.drees.solidarites-sante.gouv.fr/publications-communique-de-presse/etudes-et-resultats/260826-temps-travail-medecins-generalistes-liberaux",
        date: "26 août 2026",
      },
    ],
    translations: {
      en: {
        title: "Female self-employed physicians have lower average activity income",
        summary:
          "In France in 2021, DREES measured average annual activity income of EUR 90,000 for female physicians with a self-employed practice, compared with EUR 148,000 for males in the same scope. This is an unadjusted difference between averages, not controlled for working time, specialty, seniority, contractual sector or location.",
        nuance:
          "The income figures are the latest exhaustive linked-data estimates used by DREES but refer to 2021. The 2026 decomposition shows that changes in sex, age and contractual-sector composition affected the profession-wide average; it does not measure discrimination or isolate one cause of the individual income gap. Results for 2021-2024 are expected in 2027.",
        sourcePopulation:
          "Population measured by the sources: physicians aged 70 or younger with a self-employed practice in metropolitan France or the French overseas departments, active at the end of 2021, with positive fees and self-employed income; locum physicians and new starters during the year are excluded. The sources use female/male categories and do not measure chromosomes.",
        tags: ["income", "self-employed physicians", "health", "work", "France", "DREES"],
      },
    },
    confidence: "forte",
    lastChecked: "17 septembre 2026",
    nuance:
      "Les montants sont les dernières estimations exhaustives appariées utilisées par la DREES, mais ils portent sur 2021. La décomposition publiée en 2026 montre que l'évolution de la composition par sexe, âge et secteur influe sur la moyenne de la profession ; elle ne mesure pas une discrimination et n'isole pas une cause unique à l'écart individuel. Les résultats 2021-2024 sont annoncés pour 2027.",
  },
  {
    id: "femmes-limitations-activite-union-europeenne-2025",
    side: "femmes",
    domain: "Santé",
    title: "Limitations d'activité durables plus souvent déclarées par les femmes dans l'UE",
    metric: "26,5 % vs 21,8 %",
    summary:
      "En 2025, 26,5 % des femmes âgées de 16 ans ou plus dans l'Union européenne déclarent une limitation modérée ou sévère de leurs activités habituelles depuis au moins six mois en raison d'un problème de santé, contre 21,8 % des hommes. Il s'agit d'un écart brut de 4,7 points, non standardisé selon l'âge.",
    tags: ["santé", "limitations d'activité", "handicap", "Union européenne", "Eurostat"],
    source: {
      label: "Key figures on European living conditions – 2026 edition",
      publisher: "Eurostat",
      url: "https://ec.europa.eu/eurostat/en/web/products-key-figures/w/ks-01-26-036",
      date: "17 septembre 2026, données 2025",
    },
    additionalSources: [
      {
        label: "People with disability according to the extent of activity limitation, sex and age",
        publisher: "Eurostat",
        url: "https://ec.europa.eu/eurostat/databrowser/view/hlth_silc_12/default/table?lang=en",
        date: "données 2025",
      },
      {
        label: "Disability methodology",
        publisher: "Eurostat",
        url: "https://ec.europa.eu/eurostat/web/disability/methodology",
        date: "page consultée le 17 septembre 2026",
      },
      {
        label: "Glossary: Disability",
        publisher: "Eurostat",
        url: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Glossary:Disability",
        date: "19 mai 2026",
      },
    ],
    translations: {
      en: {
        title: "Women in the EU report long-standing activity limitations more often",
        summary:
          "In 2025, 26.5% of women aged 16 or over in the European Union reported some or severe limitation in their usual activities for at least six months because of a health problem, compared with 21.8% of men. This is an unadjusted gap of 4.7 percentage points and is not age-standardised.",
        nuance:
          "Eurostat uses the self-reported Global Activity Limitation Indicator as a statistical proxy for disability. It is not a medical diagnosis or an administrative disability status. The sex comparison is not age-standardised, and the source does not identify a single cause for the gap.",
        sourcePopulation:
          "People aged 16 or over living in private households in the 2025 EU-SILC scope, classified as women or men in Eurostat statistics. People living in institutions are generally not covered, and the source does not measure chromosomes.",
        tags: ["health", "activity limitations", "disability", "European Union", "Eurostat"],
      },
    },
    confidence: "forte",
    lastChecked: "17 septembre 2026",
    nuance:
      "Eurostat utilise l'indicateur auto-déclaré GALI comme approximation statistique du handicap. Il ne s'agit ni d'un diagnostic médical ni d'une reconnaissance administrative. La comparaison par sexe n'est pas standardisée selon l'âge et la source n'établit pas une cause unique à l'écart.",
  },
  {
    id: "femmes-personnel-sante-ecart-remuneration-region-europe-2026",
    side: "femmes",
    domain: "Revenus",
    title: "Rémunération moyenne plus faible pour les femmes du secteur de la santé et de l'aide sociale",
    metric: "−19 %/h · −28 %/mois",
    summary:
      "Dans une analyse couvrant 43 pays de la région européenne de l'OMS, les femmes du secteur de la santé et de l'aide sociale gagnent en moyenne 19 % de moins par heure et 28 % de moins par mois que les hommes. Après ajustement sur l'âge, les études, les heures travaillées et le secteur public ou privé, les écarts estimés sont de 6 % et 10 %.",
    tags: ["revenus", "santé", "aide sociale", "Europe", "écart de rémunération", "OMS"],
    source: {
      label: "Gender pay gap in the health and care sector in the WHO European Region: evidence brief",
      publisher: "Organisation mondiale de la Santé – Europe",
      url: "https://www.who.int/europe/publications/i/item/WHO-EURO-2026-13697-53471-83924",
      date: "18 septembre 2026",
    },
    additionalSources: [
      {
        label: "Health workers earn less if they are women",
        publisher: "Organisation mondiale de la Santé – Europe",
        url: "https://www.who.int/europe/news/item/18-09-2026-health-workers-earn-less-if-they-are-women",
        date: "18 septembre 2026",
      },
      {
        label: "Web annex A – national data sources",
        publisher: "Organisation mondiale de la Santé – Europe",
        url: "https://www.who.int/europe/publications/i/item/WHO-EURO-2026-13697-53471-84227",
        date: "18 septembre 2026",
      },
      {
        label: "Web annex C – methodology for decomposing the gender pay gap in the health and care sector",
        publisher: "Organisation mondiale de la Santé – Europe",
        url: "https://www.who.int/europe/publications/i/item/WHO-EURO-2026-13697-53471-84229",
        date: "18 septembre 2026",
      },
    ],
    translations: {
      en: {
        title: "Women in health and care have lower average pay",
        summary:
          "In an analysis covering 43 countries in the WHO European Region, women in health and care earn on average 19% less per hour and 28% less per month than men. After adjustment for age, education, working hours and public- or private-sector employment, the estimated gaps are 6% and 10%.",
        nuance:
          "The headline figures are pooled average gaps across countries, occupations and levels of responsibility, not an equal-job estimate. The remaining adjusted difference is unexplained by the four measured factors but is not, by itself, a direct measure of discrimination. National data sources and reference years vary.",
        sourcePopulation:
          "Population measured by the sources: wage employees in health and social care covered by nationally representative labour-force or household surveys in 43 WHO European Region Member States with sufficient data. The source uses women/men statistical categories and does not measure chromosomes.",
        tags: ["income", "health", "social care", "Europe", "gender pay gap", "WHO"],
      },
    },
    confidence: "forte",
    lastChecked: "18 septembre 2026",
    nuance:
      "Les chiffres principaux sont des écarts moyens agrégés entre pays, professions et niveaux de responsabilité, pas une estimation à poste identique. La différence ajustée reste inexpliquée par les quatre facteurs mesurés, mais ne constitue pas à elle seule une mesure directe de discrimination. Les sources nationales et années de référence varient.",
  },
  {
    id: "femmes-espaces-non-mixtes-sexe",
    side: "femmes",
    domain: "Droits",
    title: "Espaces féminins non mixtes redéfinis par le sexe au Royaume-Uni",
    metric: "2025/2026",
    summary:
      "Après l'arrêt For Women Scotland du 16 avril 2025, l'EHRC indique que, pour l'Equality Act 2010, le sexe doit être interprété comme le sexe biologique enregistré à la naissance, même en cas de Gender Recognition Certificate. Son projet de code 2026 précise que des services peuvent demander la confirmation du sexe pour assurer une prestation séparée ou non mixte légale.",
    tags: ["droits", "espaces non mixtes", "Royaume-Uni", "actuel"],
    source: {
      label: "UK Supreme Court ruling on the meaning of sex in the Equality Act: our work",
      publisher: "Equality and Human Rights Commission",
      url: "https://www.equalityhumanrights.com/our-work/uk-supreme-court-ruling-meaning-sex-equality-act-our-work",
      date: "2026",
    },
    additionalSources: [
      {
        label: "Code of practice for services, public functions and associations",
        publisher: "Equality and Human Rights Commission",
        url: "https://www.equalityhumanrights.com/equality/equality-act-2010/codes-practice/code-practice-services-public-functions-and-0",
        date: "2026",
      },
    ],
    confidence: "forte",
    lastChecked: "16 juin 2026",
    nuance:
      "Cette fiche documente une asymétrie juridique et pratique autour de la non-mixité, de la vie privée, de la dignité et de la sécurité. Elle ne dit pas que les personnes trans seraient dangereuses par nature; elle signale que l'accès fondé sur l'identité de genre peut retirer aux femmes une garantie fondée sur le sexe dans certains espaces.",
  },
  {
    id: "femmes-traite-humaine",
    side: "femmes",
    domain: "Violences",
    title: "Femmes et filles majoritaires parmi les victimes de traite détectées",
    metric: "61 %",
    summary:
      "En 2022, l'UNODC indique que les femmes et filles représentaient 61 % des victimes de traite détectées dans le monde, les filles étant souvent exploitées sexuellement.",
    tags: ["violences", "traite humaine", "exploitation", "monde"],
    source: {
      label: "Global human trafficking report: detected victims up 25 per cent",
      publisher: "UNODC",
      url: "https://www.unodc.org/unodc/en/press/releases/2024/December/unodc-global-human-trafficking-report_-detected-victims-up-25-per-cent-as-more-children-are-exploited-and-forced-labour-cases-spike.html",
      date: "2022",
    },
    confidence: "forte",
    lastChecked: "15 juin 2026",
    nuance:
      "Les victimes détectées ne représentent pas toute la traite. Les formes d'exploitation diffèrent selon l'âge, le sexe, la région et le contrôle policier.",
  },
  {
    id: "femmes-violence-numerique",
    side: "femmes",
    domain: "Numérique",
    title: "Femmes visées par les violences facilitées par la technologie",
    metric: "8,5 % / 7 %",
    summary:
      "L'enquête européenne publiée en 2026 indique que 8,5 % des femmes ont subi du cyberstalking et que 7 % des femmes en emploi ont été victimes de harcèlement sexuel en ligne. Les deux indicateurs mesurent des comportements distincts.",
    tags: ["numérique", "violences", "harcèlement", "Union européenne"],
    source: {
      label: "EU gender-based violence - a silent epidemic",
      publisher: "Agence des droits fondamentaux de l'Union européenne / EIGE",
      url: "https://fra.europa.eu/en/news-and-events/stories/eu-gender-based-violence-silent-epidemic",
      date: "mars 2026",
    },
    additionalSources: [
      {
        label: "EU gender-based violence survey - Evidence for policy and practice",
        publisher: "Agence des droits fondamentaux de l'Union européenne",
        url: "https://fra.europa.eu/en/publication/2026/eu-gender-based-violence-survey-evidence",
        date: "2026",
      },
    ],
    confidence: "forte",
    lastChecked: "11 août 2026",
    nuance:
      "Le cyberstalking et le harcèlement sexuel en ligne ne doivent pas être additionnés: une même personne peut avoir subi les deux. Certaines questions numériques détaillées n'ont été posées que dans huit États membres; le champ exact de chaque indicateur doit rester associé au rapport.",
  },
];

const sourcePopulationLabels: Record<string, string> = {
  "femmes-revenu-premier-enfant-debut-carriere-france": "Femmes et hommes en France sortis de formation initiale en 1998, 2004 ou 2010 et devenus parents pour la première fois au cours des sept années suivantes, hors naissances pendant les études. Enquêtes Génération du Céreq, suivi jusqu’en 2017 pour la dernière cohorte. Catégories statistiques de la source, sans mesure des chromosomes.",
  "femmes-promotions-internes-france-2012-2022": "Salariés de 15 à 70 ans en France hexagonale, entreprises privées d’au moins 10 salariés chaque année et au moins 10 mobilités internes en 2012–2022 ; contrats ordinaires de plus de 120 heures par an, hors apprentis, stagiaires, contrats aidés, intérim et particuliers employeurs ; salaire horaire entre 0,8 et 2 000 fois le minimum. Bases Tous salariés 2011–2022, mobilités de 2016 exclues. Catégories femmes/hommes de la source, sans mesure des chromosomes.",
  "femmes-dependance-financiere-france-2023": "Personnes de 25 ans ou plus vivant en logement ordinaire en France hexagonale, dans un ménage au revenu déclaré positif ou nul dont la personne de référence n’est pas étudiante ; ERFS 2023, indicateur du dossier Insee publié en décembre 2026. Pourcentages calculés dans chaque sexe, pas seulement parmi les personnes en couple. Catégories femmes/hommes de la source, sans mesure des chromosomes.",
  "hommes-vih-couverture-traitement-monde-2025":
    "Population mesurée : hommes et femmes de 15 ans ou plus vivant avec le VIH dans les estimations mondiales ONUSIDA pour 2025, diagnostiqués ou non. Proportion sous traitement calculée séparément dans chaque sexe. Les catégories de la source ne mesurent pas les chromosomes.",
  "hommes-tuberculose-cas-estimes-monde-2025": "Hommes et femmes de 15 ans ou plus dans les estimations mondiales d’incidence de la tuberculose pour 2025, rapport OMS 2026. Les moins de 15 ans constituent un groupe distinct. Estimations fondées sur surveillance, enquêtes et modèles ; catégories de sexe de la source, sans mesure des chromosomes.",
  "femmes-episodes-depressifs-france-2024":
    "Adultes de 18 à 79 ans interrogés dans le Baromètre de Santé publique France 2024, France hexagonale, Guadeloupe, Martinique, Guyane et La Réunion, hors Mayotte ; 34 795 réponses exploitables pour la prévalence. Catégories femmes/hommes de la source, sans mesure des chromosomes.",
  "femmes-direction-encadrement-monde-2025":
    "Personnes en emploi exerçant une profession de direction ou d’encadrement du grand groupe 1 de la Classification internationale type des professions (CITP-08 ou CITP-88) ; estimation mondiale OIT pour 2025, édition d’avril 2026, issue notamment d’enquêtes nationales sur l’emploi et auprès des ménages. Les catégories femmes/hommes sont celles des sources ; les chromosomes ne sont pas mesurés.",
  "femmes-renoncement-sortir-seules-securite-france-2025":
    "Population mesurée par la source : personnes âgées de 18 ans ou plus en logement ordinaire en France métropolitaine, Martinique, Guadeloupe et à La Réunion ; réponses internet pondérées de l’enquête socle VRS 2025 pour les perceptions. Les catégories femmes/hommes sont celles de la source, qui ne mesure pas les chromosomes.",
  "femmes-acces-fonctions-religieuses-reservees-hommes":
    "Institutions sélectionnées : Église catholique, Église orthodoxe en Amérique, Rabbinical Council of America et Dar al-Ifta d'Égypte ; règles vérifiées en octobre 2026. Contexte bouddhiste : institutions tibétaines en Inde et au Népal et Tzu Chi à Taïwan. Les repères historiques distincts et l'enquête Pew 2020 auprès d'adultes juifs aux États-Unis ne constituent pas un recensement mondial de dirigeants. Les chromosomes ne sont pas mesurés.",
  "femmes-activite-physique-hors-travail-jeunes-ue-2025":
    "Population mesurée : femmes et hommes de 16 à 29 ans vivant en ménage privé dans l'UE à 27, tous niveaux d'études réunis, enquête EU-SILC 2025. Les chiffres des âges plus élevés concernent séparément la France. Les chromosomes ne sont pas mesurés.",
  "hommes-mpox-cas-signales-france-2026":
    "Population mesurée par la source : 359 cas de mpox signalés à la surveillance française du 1er janvier au 31 août 2026, classés de sexe masculin ou féminin ; la série comprend des adultes et trois enfants de moins de 15 ans. Les chromosomes ne sont pas mesurés.",
  "femmes-douleurs-declarees-11-sites-monde":
    "Population mesurée par la source : 6 125 459 personnes de 5 ans à plus de 100 ans issues de 902 sources d'enquêtes dans 118 pays et territoires entre 1990 et 2025, classées comme femmes ou hommes dans les données réunies. Les chromosomes ne sont pas mesurés.",
  "hommes-consommation-alcool-mensuelle-ue-2025":
    "Population mesurée par la source : personnes de 16 ans ou plus vivant en ménage dans l'Union européenne, classées comme femmes ou hommes dans l'enquête EU-SILC 2025. La source ne mesure pas les chromosomes.",
  "femmes-direction-primaire-france-2024":
    "Population mesurée par la source : personnels enseignants et de direction de l'enseignement primaire en France en 2024, classés comme femmes ou hommes par l'OCDE et comptés en équivalents temps plein. Les chromosomes ne sont pas mesurés.",
  "femmes-etudes-superieures-sport-ue-2024":
    "Population mesurée par la source : personnes classées comme étudiantes ou étudiants dans les formations supérieures de sport de l'Union européenne (CITE-F 1014, niveaux 5 à 8) en 2024. La source utilise les catégories statistiques femmes/hommes et ne mesure pas les chromosomes.",
  "hommes-mesotheliome-pleural-incidence-france":
    "Population mesurée par la source : personnes classées comme femmes ou hommes dans la surveillance française du mésothéliome pleural et les statistiques nationales de mortalité. La source ne mesure pas les chromosomes.",
  "hommes-contraintes-physiques-travail-france-2024":
    "Population mesurée par la source : femmes et hommes salariés en France interrogés sur leurs conditions de travail en 2016 et 2024. La source utilise les catégories statistiques de sexe et ne mesure pas les chromosomes.",
  "hommes-accidents-travail":
    "Population mesurée : femmes et hommes des dossiers administratifs d'accidents du régime général, de la Mutualité sociale agricole et des agents territoriaux/hospitaliers couverts par la CNRACL, France hors Mayotte, 2024. Les chromosomes ne sont pas mesurés.",
  "hommes-suicide":
    "Population mesurée par les sources : femmes et hommes dont le décès a été classé comme suicide ou lésion auto-infligée intentionnelle en France et dans les États membres de l'Union européenne en 2023. Les sources utilisent les catégories femmes/hommes et ne mesurent pas les chromosomes.",
  "hommes-esperance-vie":
    "Population mesurée par la source : hommes et femmes dans les statistiques démographiques Insee. La source ne mesure pas les chromosomes.",
  "hommes-mal-etre-recours-professionnel":
    "CoviPrev vagues 34–37 : personnes en France déclarant un mal-être ou des difficultés psychologiques au cours des douze derniers mois. Séparément, Baromètre 2024 : adultes de 18–79 ans repérés avec un épisode dépressif en France hexagonale, Guadeloupe, Martinique, Guyane et La Réunion, hors Mayotte ; 5 559 réponses exploitables pour l’absence de recours thérapeutique. Catégories femmes/hommes des sources, sans mesure des chromosomes.",
  "hommes-pensions-alimentaires":
    "Population mesurée par la source : père / parent débiteur dans des décisions de justice. La source ne mesure pas les chromosomes.",
  "hommes-residence-alternee":
    "Population mesurée par la source : enfants de parents séparés et situation parentale, l'asymétrie père/mère vient de publications statistiques. La source ne mesure pas les chromosomes.",
  "hommes-femme-principale-pourvoyeuse-satisfaction":
    "Population mesurée par les sources : personnes en couple hétérosexuel interrogées dans 9 pays européens dans l'European Social Survey (2004-2018), couples mariés co-résidents dans le UK Household Longitudinal Study et couples observés dans des données administratives françaises sur les séparations. Les sources utilisent les catégories women/men et ne mesurent pas les chromosomes.",
  "hommes-filiation-paternite-test-adn-judiciaire":
    "Population mesurée par les sources : personnes concernées par une procédure française de filiation, de contestation de paternité ou de test de paternité. Les sources juridiques ne mesurent pas les chromosomes.",
  "hommes-panama-fraude-paternite-crime-2026":
    "Population mesurée par les sources : personnes concernées par la reconnaissance de paternité, la filiation et le droit pénal panaméens. Les sources juridiques ne mesurent pas les chromosomes.",
  "hommes-sorties-precoces":
    "Population mesurée par la source : hommes et femmes de 18 à 24 ans. La source ne mesure pas les chromosomes.",
  "hommes-bourses-stem-reservees-femmes":
    "Population mesurée par les sources : candidates et bénéficiaires de programmes STEM ciblant les femmes, et étudiants dans les règles générales des bourses publiques. Les sources ne mesurent pas les chromosomes.",
  "hommes-esperance-vie-monde":
    "Population mesurée par la source : female-male difference / males dans les séries internationales. La source ne mesure pas les chromosomes.",
  "hommes-suicide-monde":
    "Population mesurée par la source : males / hommes dans les estimations OMS. La source ne mesure pas les chromosomes.",
  "hommes-victimes-homicide-monde":
    "Population mesurée par la source : hommes et garçons, femmes et filles dans les estimations mondiales d’homicides intentionnels de l’ONUDC et d’ONU Femmes pour 2025. Catégories statistiques des sources, sans mesure des chromosomes.",
  "hommes-mortalite-travail-monde":
    "Population mesurée par la source : men / women dans les estimations OIT. La source ne mesure pas les chromosomes.",
  "hommes-accidents-route-monde":
    "Population mesurée par la source : males / females dans la fiche OMS. La source ne mesure pas les chromosomes.",
  "hommes-conscription":
    "Population mesurée par les sources : personnes soumises aux règles nationales de conscription dans l'Union européenne, selon les catégories femmes/hommes des textes. Les sources ne mesurent pas les chromosomes.",
  "hommes-age-retraite-differencie-ocde":
    "Population mesurée par la source : carrières-types de femmes et d'hommes partant à la retraite en 2024 selon les législations des pays de l'OCDE. La source ne mesure pas les chromosomes.",
  "hommes-population-carcerale-monde":
    "Population mesurée par la source : men / male prisoners dans le brief UNODC. La source ne mesure pas les chromosomes.",
  "hommes-decrochage-garcons-monde":
    "Population mesurée par les sources : boys / garçons et girls / filles hors de l'école, redoublement et achèvement scolaire selon UNESCO/GEM/UIS. Les sources ne mesurent pas les chromosomes.",
  "hommes-sans-abrisme":
    "Population mesurée par les sources : personnes enregistrées comme sans domicile selon les définitions nationales et classées comme hommes ou femmes dans les statistiques correspondantes. Les sources ne mesurent pas les chromosomes.",
  "hommes-violences-physiques-hors-famille-france-2025":
    "Population mesurée par la source : victimes de violences physiques et sexuelles enregistrées comme crimes ou délits par la police et la gendarmerie françaises en 2025. La source utilise les catégories femmes/hommes et ne mesure pas les chromosomes.",
  "hommes-violence-partenaire-etats-unis":
    "Population mesurée par la source : men / male victims dans l'enquête CDC. La source ne mesure pas les chromosomes.",
  "hommes-violence-domestique-royaume-uni":
    "Population mesurée : femmes et hommes de 16 ans ou plus vivant en ménage en Angleterre et au pays de Galles, ayant rempli eux-mêmes le module de la Crime Survey for England and Wales (CSEW) pendant l’année d’enquête achevée en mars 2026 ; faits au cours des douze derniers mois. La source ne mesure pas les chromosomes.",
  "hommes-violences-conjugales-aides-specialisees":
    "Population mesurée par les sources : femmes et hommes victimes de violences conjugales, usagers de dispositifs d'aide aux victimes, victimes masculines accompagnées par des services locaux et places d'hébergement sûr au Royaume-Uni. Les sources ne mesurent pas les chromosomes.",
  "hommes-agressions-sexuelles-minimisees":
    "Population mesurée par les sources : hommes et femmes adultes interrogés sur ce qui constitue une agression sexuelle, puis victimes hommes et femmes dans des études complémentaires. Les sources ne mesurent pas les chromosomes.",
  "hommes-viol-force-penetration-2018":
    "Population mesurée par les sources : textes du droit pénal français et versions successives de l'article 222-23 du Code pénal. Les sources ne mesurent pas les chromosomes.",
  "hommes-reconnaissance-viol-lois-europe":
    "Matériau mesuré par la source : définitions pénales du viol et règles de reconnaissance des victimes examinées par le Conseil de l'Europe en 2025. La source ne mesure pas les chromosomes.",
  "hommes-mis-en-cause-violences-conjugales-france":
    "Population mesurée par la source : personnes de 15 ans et plus mises en cause en France pour des violences conjugales élucidées en 2025, après audition par la police ou la gendarmerie ; comptage par infraction différente au sein de la procédure. La source ne mesure pas les chromosomes.",
  "hommes-agresseurs-declares-violences-sexuelles-femmes-france":
    "Population mesurée par la source : femmes victimes de viols, tentatives de viol ou agressions sexuelles ayant renseigné le sexe du ou des agresseurs dans l'enquête VRS 2024 du SSMSI. La source ne mesure pas les chromosomes.",
  "hommes-part-auteurs-violences-sexuelles-perception":
    "Population mesurée par la source principale : femmes majeures déclarant un viol, une tentative de viol ou une agression sexuelle dans l'enquête VRS et ayant renseigné le sexe du ou des agresseurs. La source ne mesure pas l'ensemble des hommes ni les chromosomes.",
  "hommes-sexisme-hostile-hce-2025":
    "Population mesurée par la source : personnes de 15 ans et plus en France, avec comparaison hommes/femmes dans le baromètre HCE/Toluna Harris de novembre 2025. La source ne mesure pas les chromosomes.",
  "hommes-femmes-sexisme-paternaliste-hce-2025":
    "Population mesurée par la source : personnes de 15 ans et plus en France, avec comparaison hommes/femmes dans le baromètre HCE/Toluna Harris de novembre 2025. La source ne mesure pas les chromosomes.",
  "hommes-consentement-rapports-sexuels-hce-2025":
    "Population mesurée par la source : hommes interrogés en France dans le baromètre HCE/Toluna Harris de novembre 2025. La source ne mesure pas les chromosomes.",
  "hommes-recits-antifeministes-hce-2025":
    "Population mesurée par la source : personnes interrogées en France dans le baromètre HCE/Toluna Harris de novembre 2025, avec plusieurs items rapportés pour les hommes et une comparaison hommes/femmes. La source ne mesure pas les chromosomes.",
  "hommes-vocabulaire-masculinisme-pejoratif":
    "Matériau examiné par les sources : entrées de dictionnaires et de terminologie pour les mots français masculinisme, féminisme, misogyne et misandre, rapports publics 2026 du HCE et du Sénat, et travaux de sciences sociales sur la virilité, la masculinité hégémonique et la féminité accentuée. Ces sources ne mesurent pas les chromosomes.",
  "hommes-perception-garde-enfants-hce-2025":
    "Population mesurée par les sources : personnes interrogées en France sur les perceptions de la justice familiale, et demandes de pères étudiées par le ministère de la Justice. Les sources ne mesurent pas les chromosomes.",
  "hommes-attribution-laxisme-justice-violences-sexuelles":
    "Population mesurée par les sources : juges professionnels, procureurs et personnels des juridictions judiciaires en France au 31 décembre 2025 ; magistrats affectés à l’administration centrale et dans d’autres structures exclus. Les catégories femmes/hommes sont celles des statistiques ; les sources ne mesurent pas les chromosomes.",
  "hommes-sanctions-penales-plus-lourdes":
    "Population mesurée par les sources : femmes et hommes mis en cause, poursuivis ou condamnés dans les statistiques pénales françaises, et personnes arrêtées ou condamnées dans les affaires fédérales américaines. Les sources ne mesurent pas les chromosomes.",
  "hommes-conge-paternite-ocde":
    "Population mesurée par la source : fathers / pères dans les politiques de congé. La source ne mesure pas les chromosomes.",
  "hommes-autonomie-corporelle-circoncision":
    "Population mesurée par la source : male circumcision / males dans les estimations de prévalence. La source ne mesure pas les chromosomes.",
  "hommes-deces-professionnels-etats-unis-2024":
    "Population mesurée par la source : women / men dans le recensement BLS des décès professionnels. La source ne mesure pas les chromosomes.",
  "hommes-ukraine-restrictions-sortie-2022-2025":
    "Population mesurée par les sources : men / male Ukrainian citizens d'âge militaire. La source ne mesure pas les chromosomes.",
  "femmes-ecart-salaire":
    "Population mesurée par la source : femmes et hommes dans les statistiques salariales Insee. La source ne mesure pas les chromosomes.",
  "hommes-femmes-taxe-rose-prix-genres":
    "Population mesurée par les sources : produits et services genrés comparés en France et aux États-Unis, avec catégories destinées aux femmes et aux hommes. Les sources ne mesurent pas les chromosomes.",
  "femmes-temps-partiel":
    "Population mesurée par les sources : femmes et hommes en emploi dans les statistiques Insee, et parents salariés interrogés sur l'accès perçu aux arrangements de travail flexibles. Les sources ne mesurent pas les chromosomes.",
  "femmes-violences-conjugales":
    "Population mesurée par la source principale : victimes de 15 ans et plus de violences conjugales enregistrées en France en 2025, comptées par infraction différente au sein de la procédure. Le contexte VRS porte séparément sur les adultes en logement ordinaire en France métropolitaine, Martinique, Guadeloupe et à La Réunion, pour des faits de 2024. Les sources ne mesurent pas les chromosomes.",
  "femmes-perception-desavantage-hce-2025":
    "Population mesurée par la source : personnes de 15 ans et plus en France, avec comparaisons hommes/femmes et par âge dans le baromètre HCE/Toluna Harris de novembre 2025. La source ne mesure pas les chromosomes.",
  "femmes-violences-sexuelles-transports-hce-2025":
    "Population mesurée par les sources : victimes de violences sexuelles dans les transports en commun enregistrées par la police et la gendarmerie, avec une répartition femmes/hommes disponible pour 2024. Les sources ne mesurent pas les chromosomes.",
  "femmes-sport-inegalites-hce-2025":
    "Population mesurée par les sources : personnes interrogées sur le sport en France, femmes déclarant une expérience personnelle, données de rémunération de la branche sport et revenus internationaux du sport d'élite. Les sources ne mesurent pas les chromosomes.",
  "femmes-cybersexisme-hce-2025":
    "Population mesurée par la source : victimes et répondants dans les données citées par le HCE sur le cybersexisme et la haine en ligne. La source ne mesure pas les chromosomes.",
  "femmes-deepfakes-sexuels-hce-2025":
    "Population mesurée par les sources : personnes visées par des contenus de deepfake ou hypertrucage sexuel, et personnes protégées par le droit pénal français. Les sources ne mesurent pas les chromosomes.",
  "femmes-inegalites-familiales-hce-2025":
    "Population mesurée par la source : personnes interrogées en France dans le baromètre HCE/Toluna Harris de novembre 2025, avec comparaisons femmes/hommes et items d'opinion. La source ne mesure pas les chromosomes.",
  "femmes-vecu-situations-sexistes-hce-2025":
    "Population mesurée par la source : femmes interrogées en France dans le baromètre HCE/Toluna Harris de novembre 2025. La source ne mesure pas les chromosomes.",
  "femmes-assemblee-nationale-parite-2024":
    "Population mesurée par la source : femmes et hommes élus à l'Assemblée nationale française. La source ne mesure pas les chromosomes.",
  "femmes-homicides-mineurs-condamnations":
    "Population mesurée par la source : femmes et hommes condamnés par la Justice française pour homicide volontaire sur mineur de moins de 15 ans. La source ne mesure pas les chromosomes.",
  "femmes-espaces-non-mixtes-sexe":
    "Population mesurée par la source : femmes, hommes et personnes trans dans le cadre juridique britannique sur les services séparés ou non mixtes. La source raisonne en sexe légal/biologique au sens de l'Equality Act, pas par test chromosomique individuel.",
  "femmes-ingenierie":
    "Population mesurée par les sources : femmes ingénieures et diplômées selon l'enquête IESF, filles et garçons dans les statistiques DEPP de réussite et d'orientation, et bénéficiaires de bourses sur critères sociaux. Les sources ne mesurent pas les chromosomes.",
  "femmes-separation-niveau-vie":
    "Population mesurée par la source : femmes et hommes ayant connu une séparation entre 2014 et 2020, résidant en Occitanie l'année de la séparation et suivis dans l'échantillon démographique permanent de l'Insee. La source mesure le niveau de vie du ménage et les composantes du revenu disponible, pas les chromosomes.",
  "femmes-discrimination-religieuse":
    "Population mesurée par la source : candidate visée par une décision juridique liée au sexe et à la religion. La source ne mesure pas les chromosomes.",
  "femmes-france-droit-vote-1944":
    "Population mesurée par la source : femmes dans l'histoire du droit français. La source ne mesure pas les chromosomes.",
  "femmes-france-compte-bancaire-travail-1965":
    "Population mesurée par la source : femmes mariées dans le droit civil français. La source ne mesure pas les chromosomes.",
  "femmes-france-contraception-1967":
    "Population mesurée par les sources : personnes concernées par le droit français de la contraception et de la régulation des naissances, avec conséquences corporelles et sociales principalement documentées côté femmes. Les sources ne mesurent pas les chromosomes.",
  "femmes-france-ivg-1975-1979":
    "Population mesurée par la source : femmes concernées par le droit à l'IVG en France. La source ne mesure pas les chromosomes.",
  "femmes-violences-physiques-sexuelles-monde":
    "Population mesurée par les sources : femmes et filles âgées de 15 ans ou plus dans les enquêtes de population de l'OMS sur les violences physiques ou sexuelles du partenaire intime et les violences sexuelles hors couple. Les sources ne mesurent pas les chromosomes.",
  "femmes-prison-victimisation-sexuelle-etats-unis":
    "Population mesurée par la source : female inmates / male inmates dans les prisons d'État et fédérales américaines. La source ne mesure pas les chromosomes.",
  "femmes-feminicides-monde-2024":
    "Population mesurée par la source : femmes et filles de tous âges dans les estimations mondiales 2025 d’homicides intentionnels commis par un partenaire intime actuel ou ancien, un membre de la famille ou du ménage. Catégories statistiques des sources, sans mesure des chromosomes.",
  "femmes-violences-sexuelles-conflits":
    "Population mesurée par les sources : cas vérifiés de violences sexuelles liées aux conflits, victimes civiles par sexe dans les rapports ONU, et cas documentés par l'UE ou Amnesty dans certains conflits. Les sources ne mesurent pas les chromosomes.",
  "femmes-violences-sexuelles-enfance":
    "Filles et femmes, garçons et hommes vivants au moment des estimations mondiales UNICEF publiées en 2024, ayant subi un viol ou une agression sexuelle avant 18 ans. Plusieurs générations, estimation rétrospective, pas incidence annuelle. Catégories de sexe des sources, sans mesure des chromosomes.",
  "femmes-mariage-enfants":
    "Population mesurée par la source : girls and women / filles et femmes mariées pendant l'enfance. La source ne mesure pas les chromosomes.",
  "femmes-pression-virginite-avant-mariage":
    "Population mesurée par les sources : girls and women / filles et femmes visées par les attentes sociales et pratiques de contrôle liées à la virginité, ainsi qu'adultes interrogés sur les doubles standards sexuels dans certaines enquêtes. Les sources ne mesurent pas les chromosomes.",
  "hommes-femmes-body-count-double-standard":
    "Population mesurée par les sources : participants femmes et hommes à des études sur l'évaluation d'historiques sexuels masculins et féminins, ainsi que corpus de 99 études sur les doubles standards sexuels. Les sources ne mesurent pas les chromosomes.",
  "hommes-femmes-peurs-consentement-sexuel":
    "Matériau mesuré par les sources : personnes impliquées dans les affaires de viol et d'agression sexuelle traitées par la justice française, règles françaises de preuve et de présomption d'innocence, ainsi que deux études de contexte sur les fausses allégations aux États-Unis et au Royaume-Uni. Ces sources ne permettent pas de calculer un taux général de plaintes mensongères en France et ne mesurent pas les chromosomes.",
  "femmes-mutilations-genitales":
    "Population mesurée par la source : girls and women / filles et femmes ayant subi une MGF. La source ne mesure pas les chromosomes.",
  "femmes-preference-garcons":
    "Population mesurée par la source : missing girls / filles manquantes dans les estimations démographiques. La source ne mesure pas les chromosomes.",
  "femmes-afghanistan-education":
    "Population mesurée par la source : adolescent girls / adolescentes en Afghanistan. La source ne mesure pas les chromosomes.",
  "femmes-mortalite-maternelle":
    "Population mesurée par les sources : women / femmes décédées de causes maternelles dans le monde en 2023, pendant la grossesse ou dans les 42 jours suivant sa fin ; naissances vivantes au dénominateur. Les sources ne mesurent pas les chromosomes et ne fournissent pas de population masculine comparable.",
  "femmes-sequelles-durables-accouchement":
    "Population mesurée par les sources : femmes étudiées après un accouchement pour des troubles survenant ou persistant au-delà de six semaines, avec populations et périodes d'observation variables selon les études. Les sources ne mesurent pas les chromosomes.",
  "femmes-contraception-besoins-non-couverts":
    "Population mesurée par la source : women and adolescent girls / femmes et adolescentes. La source ne mesure pas les chromosomes.",
  "femmes-iran-hijab-obligatoire":
    "Population mesurée par la source : women and girls / femmes et filles en Iran. La source ne mesure pas les chromosomes.",
  "femmes-afghanistan-taliban-restrictions":
    "Population mesurée par les sources : women and girls / femmes et filles sous autorité talibane. La source ne mesure pas les chromosomes.",
  "femmes-arabie-saoudite-reformes-tutelle":
    "Population mesurée par les sources : Saudi women / femmes en Arabie saoudite. La source ne mesure pas les chromosomes.",
  "femmes-etats-unis-dobbs-avortement":
    "Population mesurée par les sources : women / personnes cherchant un avortement selon les catégories juridiques. La source ne mesure pas les chromosomes.",
  "femmes-canada-sterilisations-sans-consentement-autochtones":
    "Population mesurée par les sources : personnes ayant subi ou allégué une stérilisation forcée ou contrainte au Canada, avec un accent particulier sur les femmes autochtones dans les témoignages, les litiges et les travaux parlementaires. Les sources ne mesurent pas les chromosomes.",
  "femmes-avortement-non-securise":
    "Population mesurée par la source : women and girls dans la fiche OMS. La source ne mesure pas les chromosomes.",
  "femmes-regles-cout-douleurs-ecole-sport":
    "Population mesurée par les sources : femmes et filles ou personnes menstruées dans des estimations de coût, de douleurs menstruelles, de protections périodiques et de participation à l'activité physique. Les sources ne mesurent pas les chromosomes.",
  "femmes-endometriose":
    "Population mesurée par la source : women and girls of reproductive age / femmes et filles en âge de procréer. La source ne mesure pas les chromosomes.",
  "femmes-arret-cardiaque-defibrillation-temoins":
    "Population mesurée par les sources : femmes et hommes victimes d'un arrêt cardiaque extrahospitalier dans quinze cohortes internationales, et personnes interrogées aux États-Unis sur leurs perceptions des obstacles à la réanimation. Les catégories femmes/hommes proviennent des études; les sources ne mesurent pas les chromosomes.",
  "femmes-troubles-anxieux-monde-2021":
    "Population mesurée par la source : personnes dans le monde estimées vivre avec un trouble anxieux en 2021, classées comme de sexe féminin ou masculin dans les données sous-jacentes. La source ne mesure pas les chromosomes.",
  "femmes-medecins-liberaux-revenu-france-2021":
    "Population mesurée par les sources : médecins de 70 ans ou moins ayant une activité libérale en France métropolitaine ou dans les DROM, actifs fin 2021, avec des honoraires et un revenu libéral positifs ; les remplaçants et les médecins ayant commencé leur activité libérale dans l'année sont exclus. Les sources utilisent les catégories femmes/hommes et ne mesurent pas les chromosomes.",
  "femmes-limitations-activite-union-europeenne-2025":
    "Population mesurée par la source : personnes âgées de 16 ans ou plus vivant en ménage privé dans le champ EU-SILC en 2025, classées comme femmes ou hommes par la statistique Eurostat. Les personnes en institution ne sont généralement pas couvertes et la source ne mesure pas les chromosomes.",
  "femmes-personnel-sante-ecart-remuneration-region-europe-2026":
    "Population mesurée par les sources : personnes salariées de la santé et de l'aide sociale couvertes par des enquêtes nationales représentatives sur la population active ou les ménages dans 43 États membres de la région européenne de l'OMS disposant de données suffisantes. Les sources utilisent les catégories femmes/hommes et ne mesurent pas les chromosomes.",
  "femmes-risque-blessure-choc-routier":
    "Population mesurée par la source : conductrices et conducteurs impliqués dans des collisions routières américaines comparables, selon 150 modèles de risque de blessure. La source utilise les catégories femmes/hommes et ne mesure pas les chromosomes.",
  "femmes-menopause-soins":
    "Population mesurée par les sources : femmes concernées par la ménopause et par son information ou sa prise en charge. Les sources ne mesurent pas les chromosomes.",
  "femmes-soin-non-remunere-emploi":
    "Population mesurée par la source : women / men âgés de 15 ans ou plus hors force de travail pour raisons de soin. La source ne mesure pas les chromosomes.",
  "femmes-charge-domestique-soin":
    "Population mesurée par la source : women and girls / men and boys dans les données ONU Femmes. La source ne mesure pas les chromosomes.",
  "femmes-droits-economiques-monde":
    "Population mesurée par la source : women / men dans les indicateurs juridiques Women, Business and the Law. La source ne mesure pas les chromosomes.",
  "femmes-representation-politique-monde":
    "Population mesurée par la source : women / femmes en responsabilités politiques. La source ne mesure pas les chromosomes.",
  "femmes-dirigeantes-paix-essentialisme":
    "Population mesurée par les sources : reines et femmes dirigeantes dans des travaux historiques et des exemples biographiques. Les sources ne mesurent pas les chromosomes.",
  "femmes-traite-humaine":
    "Population mesurée par la source : women and girls / femmes et filles parmi les victimes détectées. La source ne mesure pas les chromosomes.",
  "femmes-violence-numerique":
    "Population mesurée par la source : women / femmes dans des études aux méthodes variables. La source ne mesure pas les chromosomes.",
};

type ClaimMeta = {
  pays_ou_zone: string;
  regionScope?: string;
  periode_debut: string;
  periode_fin?: string | null;
  statut_temporel: StatutTemporel;
  intensite_contextuelle: string;
  legalType?: string;
};

const claimMetadata: Record<string, ClaimMeta> = {
  "femmes-revenu-premier-enfant-debut-carriere-france": {
    "pays_ou_zone": "France",
    "regionScope": "France",
    "periode_debut": "1998",
    "periode_fin": "2017",
    "statut_temporel": "historique",
    "intensite_contextuelle": "forte",
    "legalType": "écart estimé de revenu mensuel du travail à la trajectoire sans naissance après le premier enfant, dont les périodes sans emploi ; cohortes de sortie d’études 1998, 2004 et 2010 ; limite causale liée aux tendances avant naissance"
  },
  "femmes-promotions-internes-france-2012-2022": {
    "pays_ou_zone": "France",
    "regionScope": "France",
    "periode_debut": "2012",
    "periode_fin": "2022",
    "statut_temporel": "actuel",
    "intensite_contextuelle": "modérée",
    "legalType": "taux annuel de promotion interne reconstituée par changement de profession ; échantillon sélectionné, 2016 exclue ; écarts ajustés associatifs, pas preuve causale de discrimination"
  },
  "femmes-dependance-financiere-france-2023": {
    "pays_ou_zone": "France",
    "regionScope": "France",
    "periode_debut": "2023",
    "periode_fin": "2023",
    "statut_temporel": "actuel",
    "intensite_contextuelle": "forte",
    "legalType": "part dont le niveau de vie autonome conventionnel est sous le seuil de pauvreté, mais le niveau de vie du ménage au-dessus ; hypothèses de répartition, pas observation après séparation"
  },
  "hommes-vih-couverture-traitement-monde-2025": {
    "pays_ou_zone": "Monde",
    "regionScope": "Monde",
    "periode_debut": "2025",
    "periode_fin": "2025",
    "statut_temporel": "actuel",
    "intensite_contextuelle": "forte",
    "legalType": "proportion estimée sous traitement antirétroviral parmi les personnes de 15 ans ou plus vivant avec le VIH de chaque sexe ; pas un taux de traitement parmi les seuls diagnostics"
  },
  "hommes-violence-domestique-royaume-uni": {
    "pays_ou_zone": "Angleterre et pays de Galles",
    "regionScope": "Europe",
    "periode_debut": "2025",
    "periode_fin": "2026",
    "statut_temporel": "actuel",
    "intensite_contextuelle": "forte",
    "legalType": "proportion de personnes déclarant des violences sur douze mois, enquête achevée en mars 2026 ; partenaires, ex-partenaires et famille, violences physiques ou non physiques"
  },
  "hommes-victimes-homicide-monde": {
    "pays_ou_zone": "Monde",
    "regionScope": "Monde",
    "periode_debut": "2025",
    "periode_fin": "2025",
    "statut_temporel": "actuel",
    "intensite_contextuelle": "forte",
    "legalType": "part des hommes et garçons parmi toutes les victimes d’homicide intentionnel ; parts par lien auteur-victime au sein de chaque sexe"
  },
  "femmes-feminicides-monde-2024": {
    "pays_ou_zone": "Monde",
    "regionScope": "Monde",
    "periode_debut": "2025",
    "periode_fin": "2025",
    "statut_temporel": "actuel",
    "intensite_contextuelle": "forte",
    "legalType": "nombre mondial estimé de femmes et filles tuées par partenaire intime ou famille ; valeurs manquantes estimées, pas recensement exhaustif"
  },
  "femmes-violences-sexuelles-enfance": {
    "pays_ou_zone": "Monde",
    "regionScope": "Monde",
    "periode_debut": "2024",
    "periode_fin": "2024",
    "statut_temporel": "actuel",
    "intensite_contextuelle": "extrême",
    "legalType": "estimations rétrospectives UNICEF publiées en 2024 : viols ou agressions sexuelles avec contact avant 18 ans, pas cas annuels ni violences sans contact"
  },
  "hommes-tuberculose-cas-estimes-monde-2025": {
    "pays_ou_zone": "Monde",
    "regionScope": "Monde",
    "periode_debut": "2025",
    "periode_fin": "2025",
    "statut_temporel": "actuel",
    "intensite_contextuelle": "forte",
    "legalType": "nombre mondial estimé de nouveaux épisodes de tuberculose, rechutes comprises, chez les 15 ans ou plus ; pas un taux de risque individuel"
  },
  "femmes-episodes-depressifs-france-2024": {
    "pays_ou_zone": "France hexagonale, Guadeloupe, Martinique, Guyane et La Réunion (hors Mayotte)",
    "regionScope": "Europe et outre-mer français",
    "periode_debut": "2024",
    "periode_fin": "2024",
    "statut_temporel": "actuel",
    "intensite_contextuelle": "forte",
    "legalType": "prévalence pondérée d’épisodes dépressifs repérés par questionnaire au cours des douze derniers mois ; pas seulement diagnostics ou consultations"
  },
  "femmes-direction-encadrement-monde-2025": {
    pays_ou_zone: "Monde",
    regionScope: "Monde",
    periode_debut: "2025",
    periode_fin: "2025",
    statut_temporel: "actuel",
    intensite_contextuelle: "forte",
    legalType: "part estimée des femmes parmi les personnes en emploi dans les professions de management ; plusieurs niveaux de responsabilité",
  },
  "femmes-renoncement-sortir-seules-securite-france-2025": {
    pays_ou_zone: "France métropolitaine, Martinique, Guadeloupe et La Réunion",
    regionScope: "Europe et outre-mer français",
    periode_debut: "2025",
    periode_fin: "2025",
    statut_temporel: "actuel",
    intensite_contextuelle: "forte",
    legalType: "comportement et perception de sécurité déclarés, réponses internet pondérées ; pas un taux de victimation",
  },
  "femmes-mortalite-maternelle": {
    pays_ou_zone: "Monde",
    regionScope: "Monde",
    periode_debut: "2023",
    periode_fin: "2023",
    statut_temporel: "actuel",
    intensite_contextuelle: "forte",
    legalType: "ratio estimé de décès maternels pour 100 000 naissances vivantes",
  },
  "femmes-sequelles-durables-accouchement": {
    pays_ou_zone: "Monde, couverture des études hétérogène",
    regionScope: "Monde",
    periode_debut: "synthèse de 2023 ; périodes d’études variables",
    periode_fin: null,
    statut_temporel: "actuel",
    intensite_contextuelle: "forte",
    legalType: "estimation de troubles durables après l'accouchement, non enquête mondiale représentative",
  },
  "femmes-acces-fonctions-religieuses-reservees-hommes": {
    pays_ou_zone: "Institutions citées : Église catholique, orthodoxie en Amérique, conseil rabbinique américain, Égypte ; contexte bouddhiste en Inde, au Népal et à Taïwan",
    regionScope: "Monde",
    periode_debut: "2026",
    periode_fin: "2026",
    statut_temporel: "actuel",
    intensite_contextuelle: "forte",
    legalType: "règles institutionnelles d'accès à l'ordination, au rabbinat ou à la direction des prières ; ouvertures historiques et contexte bouddhiste distincts, non droit étatique général",
  },
  "femmes-activite-physique-hors-travail-jeunes-ue-2025": {
    pays_ou_zone: "Union européenne (27 États membres)",
    regionScope: "Europe",
    periode_debut: "2025",
    periode_fin: "2025",
    statut_temporel: "actuel",
    intensite_contextuelle: "moyenne",
    legalType: "activité physique hors travail déclarée 4 à 6 fois par semaine, 16-29 ans",
  },
  "hommes-mpox-cas-signales-france-2026": {
    pays_ou_zone: "France",
    regionScope: "Europe",
    periode_debut: "2026-01-01",
    periode_fin: "2026-08-31",
    statut_temporel: "actuel",
    intensite_contextuelle: "moyenne",
    legalType: "répartition par sexe des cas de mpox signalés",
  },
  "femmes-douleurs-declarees-11-sites-monde": {
    pays_ou_zone: "118 pays et territoires",
    regionScope: "Monde",
    periode_debut: "1990",
    periode_fin: "2025",
    statut_temporel: "variable selon pays",
    intensite_contextuelle: "moyenne",
    legalType: "prévalence modélisée de douleurs autodéclarées à 11 sites anatomiques",
  },
  "hommes-consommation-alcool-mensuelle-ue-2025": {
    pays_ou_zone: "Union européenne (27 États membres)",
    regionScope: "Europe",
    periode_debut: "2025",
    periode_fin: "2025",
    statut_temporel: "actuel",
    intensite_contextuelle: "moyenne",
    legalType: "fréquence autodéclarée de consommation d'alcool au moins mensuelle",
  },
  "femmes-direction-primaire-france-2024": {
    pays_ou_zone: "France",
    regionScope: "Europe",
    periode_debut: "2024",
    periode_fin: "2024",
    statut_temporel: "actuel",
    intensite_contextuelle: "forte",
    legalType: "composition du personnel enseignant et de direction du primaire",
  },
  "femmes-etudes-superieures-sport-ue-2024": {
    pays_ou_zone: "Union européenne (27 États membres)",
    regionScope: "Europe",
    periode_debut: "2024",
    periode_fin: "2024",
    statut_temporel: "actuel",
    intensite_contextuelle: "forte",
    legalType: "inscriptions dans l'enseignement supérieur, domaine du sport",
  },
  "hommes-mesotheliome-pleural-incidence-france": {
    pays_ou_zone: "France",
    regionScope: "Europe",
    periode_debut: "2018",
    periode_fin: "2021",
    statut_temporel: "actuel",
    intensite_contextuelle: "forte",
    legalType: "incidence estimée d'un cancer lié à l'amiante",
  },
  "hommes-contraintes-physiques-travail-france-2024": {
    pays_ou_zone: "France",
    regionScope: "Europe",
    periode_debut: "2016",
    periode_fin: "2024",
    statut_temporel: "persistant",
    intensite_contextuelle: "forte",
    legalType: "conditions de travail et exposition physique déclarée",
  },
  "hommes-accidents-travail": {
    pays_ou_zone: "France hors Mayotte",
    periode_debut: "2024",
    periode_fin: "2024",
    statut_temporel: "persistant",
    intensite_contextuelle: "forte",
    legalType: "santé et sécurité au travail",
  },
  "hommes-suicide": {
    pays_ou_zone: "France et Union européenne",
    regionScope: "Europe",
    periode_debut: "2023",
    periode_fin: "2023",
    statut_temporel: "actuel",
    intensite_contextuelle: "forte",
    legalType: "santé publique",
  },
  "hommes-esperance-vie": {
    pays_ou_zone: "France",
    regionScope: "Europe",
    periode_debut: "2025",
    periode_fin: "2025",
    statut_temporel: "persistant",
    intensite_contextuelle: "moyenne",
    legalType: "démographie",
  },
  "hommes-mal-etre-recours-professionnel": {
    pays_ou_zone: "France ; Baromètre 2024 : Hexagone, Guadeloupe, Martinique, Guyane et La Réunion, hors Mayotte",
    regionScope: "Europe et outre-mer français",
    periode_debut: "2022",
    periode_fin: "2024",
    statut_temporel: "actuel",
    intensite_contextuelle: "moyenne",
    legalType: "deux indicateurs distincts : parole à un professionnel parmi les personnes déclarant un mal-être (2022–2023) et absence de recours thérapeutique parmi les épisodes dépressifs repérés (2024) ; aucune évolution comparable",
  },
  "hommes-pensions-alimentaires": {
    pays_ou_zone: "France",
    periode_debut: "2013",
    statut_temporel: "données insuffisantes",
    intensite_contextuelle: "moyenne",
    legalType: "droit familial",
  },
  "hommes-residence-alternee": {
    pays_ou_zone: "France",
    periode_debut: "2023",
    statut_temporel: "actuel",
    intensite_contextuelle: "moyenne",
    legalType: "droit familial",
  },
  "hommes-femme-principale-pourvoyeuse-satisfaction": {
    pays_ou_zone: "Royaume-Uni, France et 9 pays européens",
    regionScope: "Europe",
    periode_debut: "2004",
    periode_fin: "2018",
    statut_temporel: "persistant",
    intensite_contextuelle: "moyenne",
    legalType: "revenus relatifs, satisfaction et stabilité du couple",
  },
  "hommes-filiation-paternite-test-adn-judiciaire": {
    pays_ou_zone: "France",
    regionScope: "Europe",
    periode_debut: "2025",
    periode_fin: "2026",
    statut_temporel: "actuel",
    intensite_contextuelle: "forte",
    legalType: "filiation, contestation de paternité et expertise biologique",
  },
  "hommes-panama-fraude-paternite-crime-2026": {
    pays_ou_zone: "Panama",
    regionScope: "Amérique centrale",
    periode_debut: "2026",
    periode_fin: "2026",
    statut_temporel: "actuel",
    intensite_contextuelle: "forte",
    legalType: "droit pénal de la filiation et reconnaissance de paternité",
  },
  "hommes-sorties-precoces": {
    pays_ou_zone: "France",
    periode_debut: "2023",
    statut_temporel: "actuel",
    intensite_contextuelle: "moyenne",
    legalType: "éducation",
  },
  "hommes-bourses-stem-reservees-femmes": {
    pays_ou_zone: "France",
    regionScope: "Europe",
    periode_debut: "2025",
    periode_fin: "2026",
    statut_temporel: "actuel",
    intensite_contextuelle: "moyenne",
    legalType: "aides scolaires et action positive",
  },
  "hommes-decrochage-garcons-monde": {
    pays_ou_zone: "Monde",
    periode_debut: "2024",
    statut_temporel: "actuel",
    intensite_contextuelle: "forte",
    legalType: "éducation",
  },
  "hommes-conscription": {
    pays_ou_zone: "Union européenne",
    regionScope: "Europe",
    periode_debut: "2025",
    periode_fin: "2026",
    statut_temporel: "variable selon pays",
    intensite_contextuelle: "forte",
    legalType: "conscription et obligations militaires",
  },
  "hommes-age-retraite-differencie-ocde": {
    pays_ou_zone: "OCDE",
    regionScope: "Pays de l'OCDE",
    periode_debut: "2024",
    periode_fin: "2024",
    statut_temporel: "variable selon pays",
    intensite_contextuelle: "moyenne",
    legalType: "âge légal de retraite et droits à pension",
  },
  "hommes-accidents-route-monde": {
    pays_ou_zone: "Monde",
    regionScope: "Monde",
    periode_debut: "2026",
    statut_temporel: "actuel",
    intensite_contextuelle: "forte",
    legalType: "sécurité routière",
  },
  "hommes-deces-professionnels-etats-unis-2024": {
    pays_ou_zone: "États-Unis",
    regionScope: "Amérique du Nord",
    periode_debut: "1970",
    periode_fin: "2024",
    statut_temporel: "persistant",
    intensite_contextuelle: "forte",
    legalType: "santé et sécurité au travail",
  },
  "hommes-ukraine-restrictions-sortie-2022-2025": {
    pays_ou_zone: "Ukraine",
    regionScope: "Europe",
    periode_debut: "2022",
    periode_fin: "2025",
    statut_temporel: "lié à une crise",
    intensite_contextuelle: "extrême",
    legalType: "loi martiale et mobilité",
  },
  "hommes-violences-physiques-hors-famille-france-2025": {
    pays_ou_zone: "France",
    regionScope: "Europe",
    periode_debut: "2025",
    periode_fin: "2025",
    statut_temporel: "actuel",
    intensite_contextuelle: "forte",
    legalType: "violences physiques enregistrées hors cadre familial",
  },
  "hommes-violences-conjugales-aides-specialisees": {
    pays_ou_zone: "France et Royaume-Uni",
    regionScope: "Europe",
    periode_debut: "2024",
    periode_fin: "2025",
    statut_temporel: "persistant",
    intensite_contextuelle: "forte",
    legalType: "aide aux victimes et violences conjugales",
  },
  "hommes-agressions-sexuelles-minimisees": {
    pays_ou_zone: "États-Unis",
    regionScope: "Amérique du Nord",
    periode_debut: "2017",
    statut_temporel: "persistant",
    intensite_contextuelle: "forte",
    legalType: "violences sexuelles et perception sociale",
  },
  "hommes-viol-force-penetration-2018": {
    pays_ou_zone: "France",
    regionScope: "Europe",
    periode_debut: "1994",
    periode_fin: "2018",
    statut_temporel: "partiellement réformé",
    intensite_contextuelle: "forte",
    legalType: "définition pénale du viol",
  },
  "hommes-reconnaissance-viol-lois-europe": {
    pays_ou_zone: "Europe",
    regionScope: "Conseil de l'Europe",
    periode_debut: "2025",
    periode_fin: "2025",
    statut_temporel: "variable selon pays",
    intensite_contextuelle: "forte",
    legalType: "définition pénale du viol et reconnaissance des victimes",
  },
  "hommes-mis-en-cause-violences-conjugales-france": {
    pays_ou_zone: "France",
    regionScope: "Europe",
    periode_debut: "2025",
    periode_fin: "2025",
    statut_temporel: "actuel",
    intensite_contextuelle: "forte",
    legalType: "mis en cause pour violences conjugales élucidées ; comptage par infraction",
  },
  "femmes-violences-conjugales": {
    pays_ou_zone: "France",
    regionScope: "Europe",
    periode_debut: "2025",
    periode_fin: "2025",
    statut_temporel: "actuel",
    intensite_contextuelle: "forte",
    legalType: "victimes de violences conjugales enregistrées ; comptage par infraction",
  },
  "hommes-agresseurs-declares-violences-sexuelles-femmes-france": {
    pays_ou_zone: "France",
    regionScope: "Europe",
    periode_debut: "2023",
    periode_fin: "2024",
    statut_temporel: "actuel",
    intensite_contextuelle: "forte",
    legalType: "viols, tentatives de viol et agressions sexuelles",
  },
  "hommes-part-auteurs-violences-sexuelles-perception": {
    pays_ou_zone: "France",
    regionScope: "Europe",
    periode_debut: "2023",
    periode_fin: "2024",
    statut_temporel: "actuel",
    intensite_contextuelle: "forte",
    legalType: "interprétation statistique des violences sexuelles déclarées",
  },
  "hommes-sexisme-hostile-hce-2025": {
    pays_ou_zone: "France",
    regionScope: "Europe",
    periode_debut: "2025",
    statut_temporel: "actuel",
    intensite_contextuelle: "forte",
    legalType: "baromètre d'opinion et stéréotypes sexistes",
  },
  "hommes-femmes-sexisme-paternaliste-hce-2025": {
    pays_ou_zone: "France",
    regionScope: "Europe",
    periode_debut: "2025",
    statut_temporel: "actuel",
    intensite_contextuelle: "moyenne",
    legalType: "baromètre d'opinion et stéréotypes sexistes",
  },
  "hommes-consentement-rapports-sexuels-hce-2025": {
    pays_ou_zone: "France",
    regionScope: "Europe",
    periode_debut: "2025",
    statut_temporel: "actuel",
    intensite_contextuelle: "forte",
    legalType: "baromètre d'opinion, consentement et violences sexuelles",
  },
  "hommes-recits-antifeministes-hce-2025": {
    pays_ou_zone: "France",
    regionScope: "Europe",
    periode_debut: "2025",
    statut_temporel: "actuel",
    intensite_contextuelle: "moyenne",
    legalType: "baromètre d'opinion et représentations du féminisme",
  },
  "hommes-vocabulaire-masculinisme-pejoratif": {
    pays_ou_zone: "Francophonie",
    regionScope: "France et Québec",
    periode_debut: "2020",
    periode_fin: "2026",
    statut_temporel: "actuel",
    intensite_contextuelle: "moyenne",
    legalType: "lexicographie et représentations publiques",
  },
  "hommes-perception-garde-enfants-hce-2025": {
    pays_ou_zone: "France",
    regionScope: "Europe",
    periode_debut: "2013",
    periode_fin: "2025",
    statut_temporel: "actuel",
    intensite_contextuelle: "moyenne",
    legalType: "perception de la justice familiale et résidence des enfants",
  },
  "hommes-attribution-laxisme-justice-violences-sexuelles": {
    pays_ou_zone: "France",
    regionScope: "Europe",
    periode_debut: "2025",
    periode_fin: "2025",
    statut_temporel: "actuel",
    intensite_contextuelle: "moyenne",
    legalType: "composition des personnels de justice et violences sexuelles",
  },
  "hommes-sanctions-penales-plus-lourdes": {
    pays_ou_zone: "France et États-Unis",
    regionScope: "Europe et Amérique du Nord",
    periode_debut: "2011",
    periode_fin: "2022",
    statut_temporel: "persistant",
    intensite_contextuelle: "forte",
    legalType: "peines pénales et emprisonnement",
  },
  "hommes-femmes-taxe-rose-prix-genres": {
    pays_ou_zone: "France et États-Unis",
    regionScope: "Europe et Amérique du Nord",
    periode_debut: "2015",
    periode_fin: "2018",
    statut_temporel: "persistant",
    intensite_contextuelle: "faible à moyenne",
    legalType: "prix genrés et marketing différencié",
  },
  "femmes-separation-niveau-vie": {
    pays_ou_zone: "Occitanie (France)",
    regionScope: "Europe",
    periode_debut: "2014",
    periode_fin: "2020",
    statut_temporel: "actuel",
    intensite_contextuelle: "moyenne",
    legalType: "niveau de vie du ménage après séparation",
  },
  "femmes-france-droit-vote-1944": {
    pays_ou_zone: "France",
    periode_debut: "1789",
    periode_fin: "1945",
    statut_temporel: "historique",
    intensite_contextuelle: "forte",
    legalType: "droits politiques",
  },
  "femmes-france-compte-bancaire-travail-1965": {
    pays_ou_zone: "France",
    periode_debut: "1804",
    periode_fin: "1965",
    statut_temporel: "historique",
    intensite_contextuelle: "forte",
    legalType: "droit civil et bancaire",
  },
  "femmes-france-contraception-1967": {
    pays_ou_zone: "France",
    periode_debut: "1920",
    periode_fin: "1967",
    statut_temporel: "historique",
    intensite_contextuelle: "forte",
    legalType: "santé reproductive",
  },
  "femmes-france-ivg-1975-1979": {
    pays_ou_zone: "France",
    periode_debut: "1920",
    periode_fin: "1979",
    statut_temporel: "historique",
    intensite_contextuelle: "forte",
    legalType: "santé reproductive",
  },
  "femmes-iran-hijab-obligatoire": {
    pays_ou_zone: "Iran",
    regionScope: "Moyen-Orient",
    periode_debut: "1979",
    statut_temporel: "actuel",
    intensite_contextuelle: "forte",
    legalType: "contrôle vestimentaire",
  },
  "femmes-afghanistan-taliban-restrictions": {
    pays_ou_zone: "Afghanistan",
    regionScope: "Asie centrale",
    periode_debut: "2021",
    statut_temporel: "actuel",
    intensite_contextuelle: "extrême",
    legalType: "contrôle vestimentaire et mobilité",
  },
  "femmes-arabie-saoudite-reformes-tutelle": {
    pays_ou_zone: "Arabie saoudite",
    regionScope: "Moyen-Orient",
    periode_debut: "2018",
    statut_temporel: "partiellement réformé",
    intensite_contextuelle: "moyenne",
    legalType: "tutelle et mobilité",
  },
  "femmes-etats-unis-dobbs-avortement": {
    pays_ou_zone: "États-Unis",
    regionScope: "Amérique du Nord",
    periode_debut: "2022",
    statut_temporel: "variable selon pays",
    intensite_contextuelle: "forte",
    legalType: "santé reproductive",
  },
  "femmes-canada-sterilisations-sans-consentement-autochtones": {
    pays_ou_zone: "Canada",
    regionScope: "Amérique du Nord",
    periode_debut: "1948",
    periode_fin: "2025",
    statut_temporel: "persistant",
    intensite_contextuelle: "forte",
    legalType: "consentement médical et santé reproductive",
  },
  "femmes-homicides-mineurs-condamnations": {
    pays_ou_zone: "France",
    regionScope: "Europe",
    periode_debut: "1996",
    periode_fin: "2015",
    statut_temporel: "persistant",
    intensite_contextuelle: "forte",
    legalType: "homicide volontaire sur mineur de moins de 15 ans",
  },
  "femmes-perception-desavantage-hce-2025": {
    pays_ou_zone: "France",
    regionScope: "Europe",
    periode_debut: "2025",
    statut_temporel: "actuel",
    intensite_contextuelle: "moyenne",
    legalType: "baromètre d'opinion et perception des désavantages",
  },
  "femmes-violences-sexuelles-transports-hce-2025": {
    pays_ou_zone: "France",
    regionScope: "Europe",
    periode_debut: "2024",
    periode_fin: "2026",
    statut_temporel: "actuel",
    intensite_contextuelle: "forte",
    legalType: "violences sexuelles enregistrées dans les transports",
  },
  "femmes-sport-inegalites-hce-2025": {
    pays_ou_zone: "France et monde",
    regionScope: "Europe et monde",
    periode_debut: "2021",
    periode_fin: "2025",
    statut_temporel: "persistant",
    intensite_contextuelle: "moyenne",
    legalType: "sport, revenus et représentation",
  },
  "femmes-cybersexisme-hce-2025": {
    pays_ou_zone: "France",
    regionScope: "Europe",
    periode_debut: "2025",
    statut_temporel: "actuel",
    intensite_contextuelle: "forte",
    legalType: "cybersexisme et haine en ligne",
  },
  "femmes-deepfakes-sexuels-hce-2025": {
    pays_ou_zone: "France",
    regionScope: "Europe",
    periode_debut: "2024",
    periode_fin: "2026",
    statut_temporel: "actuel",
    intensite_contextuelle: "forte",
    legalType: "deepfakes sexuels et droit pénal",
  },
  "femmes-inegalites-familiales-hce-2025": {
    pays_ou_zone: "France",
    regionScope: "Europe",
    periode_debut: "2025",
    statut_temporel: "actuel",
    intensite_contextuelle: "moyenne",
    legalType: "baromètre d'opinion, famille et travail domestique",
  },
  "femmes-vecu-situations-sexistes-hce-2025": {
    pays_ou_zone: "France",
    regionScope: "Europe",
    periode_debut: "2025",
    statut_temporel: "actuel",
    intensite_contextuelle: "forte",
    legalType: "situations sexistes déclarées et violences sexuelles",
  },
  "femmes-assemblee-nationale-parite-2024": {
    pays_ou_zone: "France",
    regionScope: "Europe",
    periode_debut: "2017",
    periode_fin: "2024",
    statut_temporel: "en baisse",
    intensite_contextuelle: "moyenne",
    legalType: "représentation politique",
  },
  "femmes-prison-victimisation-sexuelle-etats-unis": {
    pays_ou_zone: "États-Unis",
    regionScope: "Amérique du Nord",
    periode_debut: "2023",
    periode_fin: "2024",
    statut_temporel: "actuel",
    intensite_contextuelle: "forte",
    legalType: "victimisation sexuelle en détention",
  },
  "femmes-violences-sexuelles-conflits": {
    pays_ou_zone: "Monde",
    regionScope: "Monde",
    periode_debut: "2021",
    periode_fin: "2026",
    statut_temporel: "lié à une crise",
    intensite_contextuelle: "extrême",
    legalType: "violences sexuelles liées aux conflits",
  },
  "femmes-arret-cardiaque-defibrillation-temoins": {
    pays_ou_zone: "Plusieurs pays",
    regionScope: "International",
    periode_debut: "2018",
    periode_fin: "2025",
    statut_temporel: "persistant",
    intensite_contextuelle: "forte",
    legalType: "secours d'urgence, réanimation et défibrillation",
  },
  "femmes-risque-blessure-choc-routier": {
    pays_ou_zone: "États-Unis",
    regionScope: "Amérique du Nord",
    periode_debut: "2026",
    periode_fin: "2026",
    statut_temporel: "actuel",
    intensite_contextuelle: "forte",
    legalType: "sécurité routière et risque de blessure",
  },
  "femmes-menopause-soins": {
    pays_ou_zone: "Monde",
    regionScope: "Monde",
    periode_debut: "2019",
    periode_fin: "2025",
    statut_temporel: "persistant",
    intensite_contextuelle: "moyenne",
    legalType: "accès aux soins et prévention",
  },
  "femmes-regles-cout-douleurs-ecole-sport": {
    pays_ou_zone: "France et pays comparables",
    regionScope: "Europe",
    periode_debut: "2019",
    periode_fin: "2026",
    statut_temporel: "persistant",
    intensite_contextuelle: "moyenne",
    legalType: "santé menstruelle, éducation et sport",
  },
  "femmes-pression-virginite-avant-mariage": {
    pays_ou_zone: "Monde",
    regionScope: "Monde",
    periode_debut: "2018",
    periode_fin: "2023",
    statut_temporel: "persistant",
    intensite_contextuelle: "forte",
    legalType: "autonomie corporelle et normes sexuelles",
  },
  "hommes-femmes-body-count-double-standard": {
    pays_ou_zone: "Monde",
    regionScope: "Monde",
    periode_debut: "2020",
    periode_fin: "2025",
    statut_temporel: "actuel",
    intensite_contextuelle: "moyenne",
    legalType: "normes sexuelles et réputation",
  },
  "hommes-femmes-peurs-consentement-sexuel": {
    pays_ou_zone: "France, États-Unis et Royaume-Uni",
    regionScope: "Europe et Amérique du Nord",
    periode_debut: "2010",
    periode_fin: "2024",
    statut_temporel: "actuel",
    intensite_contextuelle: "forte",
    legalType: "preuve pénale, classements et fausses allégations",
  },
  "femmes-violences-physiques-sexuelles-monde": {
    pays_ou_zone: "Monde",
    regionScope: "Monde",
    periode_debut: "2000",
    periode_fin: "2023",
    statut_temporel: "persistant",
    intensite_contextuelle: "extrême",
    legalType: "violences conjugales et sexuelles",
  },
  "femmes-violence-numerique": {
    pays_ou_zone: "Union européenne",
    regionScope: "Europe",
    periode_debut: "2020",
    periode_fin: "2026",
    statut_temporel: "actuel",
    intensite_contextuelle: "forte",
    legalType: "cyberharcèlement et violences sexuelles en ligne",
  },
  "femmes-troubles-anxieux-monde-2021": {
    pays_ou_zone: "Monde",
    regionScope: "Monde",
    periode_debut: "2021",
    periode_fin: "2021",
    statut_temporel: "actuel",
    intensite_contextuelle: "forte",
    legalType: "santé mentale et troubles anxieux",
  },
  "femmes-medecins-liberaux-revenu-france-2021": {
    pays_ou_zone: "France",
    regionScope: "Europe",
    periode_debut: "2021",
    periode_fin: "2021",
    statut_temporel: "actuel",
    intensite_contextuelle: "forte",
    legalType: "revenus d'activité des médecins libéraux",
  },
  "femmes-limitations-activite-union-europeenne-2025": {
    pays_ou_zone: "Union européenne",
    regionScope: "Europe",
    periode_debut: "2025",
    periode_fin: "2025",
    statut_temporel: "actuel",
    intensite_contextuelle: "moyenne",
    legalType: "santé déclarée et limitations durables d'activité",
  },
  "femmes-personnel-sante-ecart-remuneration-region-europe-2026": {
    pays_ou_zone: "Région européenne de l'OMS",
    regionScope: "Europe et Asie centrale",
    periode_debut: "années de référence variables selon le pays",
    statut_temporel: "actuel",
    intensite_contextuelle: "forte",
    legalType: "rémunération du travail salarié dans la santé et l'aide sociale",
  },
  "femmes-espaces-non-mixtes-sexe": {
    pays_ou_zone: "Royaume-Uni",
    regionScope: "Europe",
    periode_debut: "2025",
    periode_fin: "2026",
    statut_temporel: "actuel",
    intensite_contextuelle: "forte",
    legalType: "services séparés ou non mixtes fondés sur le sexe",
  },
  "femmes-dirigeantes-paix-essentialisme": {
    pays_ou_zone: "Europe",
    regionScope: "Europe, avec exemples comparatifs hors Europe",
    periode_debut: "1480",
    periode_fin: "1913",
    statut_temporel: "historique",
    intensite_contextuelle: "moyenne",
    legalType: "leadership politique et guerre",
  },
};

function inferZone(claim: RawClaim) {
  const text = `${claim.title} ${claim.summary} ${claim.tags.join(" ")}`;
  if (text.includes("États-Unis")) return "États-Unis";
  if (text.includes("Royaume-Uni") || text.includes("Angleterre")) return "Royaume-Uni";
  if (text.includes("OCDE")) return "OCDE";
  if (text.includes("Afghanistan")) return "Afghanistan";
  if (text.includes("Iran")) return "Iran";
  if (text.includes("Arabie saoudite")) return "Arabie saoudite";
  if (text.includes("Ukraine")) return "Ukraine";
  if (text.includes("monde") || text.includes("mondial") || text.includes("mondiale")) return "Monde";
  return "France";
}

function inferStatus(claim: RawClaim): StatutTemporel {
  const text = `${claim.title} ${claim.summary} ${claim.tags.join(" ")}`.toLowerCase();
  if (text.includes("historique")) return "historique";
  if (text.includes("variable")) return "variable selon pays";
  if (text.includes("partiellement")) return "partiellement réformé";
  if (text.includes("crise") || text.includes("conflit") || text.includes("guerre")) {
    return "lié à une crise";
  }
  if (claim.confidence === "à vérifier") return "données insuffisantes";
  return "actuel";
}

function buildClaim(claim: RawClaim): Claim {
  const explicit = claimMetadata[claim.id];
  const pays_ou_zone = explicit?.pays_ou_zone ?? inferZone(claim);
  const statut_temporel = explicit?.statut_temporel ?? inferStatus(claim);
  const periode_debut = explicit?.periode_debut ?? claim.source.date;
  const periode_fin = explicit?.periode_fin ?? null;
  const sourcePopulation = sourcePopulationLabels[claim.id] ?? "";
  const methodNote =
    claim.side === "hommes"
      ? "Dans isora, l'axe masculin suit la définition éditoriale Homme = personne XY. La source conserve toutefois son libellé statistique propre et ne mesure pas les chromosomes sauf indication contraire."
      : "Dans isora, l'axe féminin suit la définition éditoriale Femme = personne XX. La source conserve toutefois son libellé statistique propre et ne mesure pas les chromosomes sauf indication contraire.";

  return {
    ...claim,
    angle: claim.angle ?? "désavantage_subi",
    sourcePopulation,
    categorie_isora: claim.side === "hommes" ? "Homme (XY)" : "Femme (XX)",
    libelle_source: sourcePopulation,
    mesure_chromosomes: false,
    theme: claim.domain,
    pays_ou_zone,
    periode_debut,
    periode_fin,
    statut_temporel,
    intensite_contextuelle: explicit?.intensite_contextuelle ?? "moyenne",
    fait_resume: claim.summary,
    source_url: claim.source.url,
    date_consultation: claim.lastChecked,
    countryScope: pays_ou_zone,
    regionScope: explicit?.regionScope ?? (pays_ou_zone === "Monde" ? "Monde" : ""),
    periodStart: periode_debut,
    periodEnd: periode_fin,
    currentStatus: statut_temporel,
    legalType: explicit?.legalType ?? claim.domain.toLowerCase(),
    methodNote,
  };
}

export const claims: Claim[] = rawClaims.map(buildClaim);

export const tagLabels = Array.from(
  new Set(claims.flatMap((claim) => claim.tags)),
).sort((a, b) => a.localeCompare(b, "fr"));

export const domains = Array.from(new Set(claims.map((claim) => claim.domain)));
