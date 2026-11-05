import type {
  Chapter,
  Course,
  DatabaseSchema,
  Instructor,
  LibraryResource,
  NewsPost,
  Profile,
  Quiz,
  SiteSettings,
  Webinar,
} from "@/types/database";

const NOW = "2026-11-05T12:00:00.000Z";

export const INITIAL_INSTRUCTOR_ID = "00000000-0000-0000-0000-000000000101";

export const INITIAL_SITE_SETTINGS: SiteSettings = {
  id: "global",
  hero_title:
    "Développez vos compétences. Prévenez les risques. Protégez la santé au travail.",
  hero_subtitle:
    "Formez-vous aux meilleures pratiques en hygiène industrielle, santé et sécurité au travail et environnement, avec LYNX ACADEMY, une initiative d'EHS LYNX AFRIK.",
  hero_primary_cta: "Découvrir les formations",
  hero_secondary_cta: "Voir les prochains webinaires",
  institution_presentation:
    "EHS LYNX AFRIK est un cabinet et organisme de référence spécialisé en hygiène industrielle, santé et sécurité au travail (SST) et environnement au Burkina Faso et en Afrique francophone. À travers LYNX ACADEMY, nous accompagnons les entreprises minières, industrielles, énergétiques et de services ainsi que les préventeurs dans le renforcement opérationnel des compétences et l'évaluation maîtrise des expositions professionnelles.",
  contact_address: "02 BP 5922 Ouagadougou 02, Burkina Faso",
  contact_email: "info@ehslynx.com",
  contact_phone_bf: "+226 05 18 18 81",
  contact_phone_int: "+1 646 269 8937",
  cancellation_policy:
    "Toute demande d'annulation ou de report d'inscription doit être formulée par écrit à info@ehslynx.com avant l'ouverture de la session. Les modalités de report sur une session ultérieure ou de remboursement s'appliquent conformément aux Conditions Générales de Vente d'EHS LYNX AFRIK.",
  social_links: {
    facebook: "https://facebook.com",
    linkedin: "https://linkedin.com",
    twitter: "https://x.com",
    youtube: "https://youtube.com",
  },
  updated_at: NOW,
};

export const INITIAL_PROFILES: Profile[] = [
  {
    id: "00000000-0000-0000-0000-000000000001",
    email: "admin@ehslynx.com",
    password_hash: "AdminLynx@2026",
    first_name: "Administrateur",
    last_name: "EHS LYNX AFRIK",
    phone: "+226 05 18 18 81",
    organization: "EHS LYNX AFRIK",
    job_title: "Direction Pédagogique & Opérations",
    country: "Burkina Faso",
    role: "admin",
    email_verified: true,
    consent_privacy_policy: true,
    is_active: true,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "00000000-0000-0000-0000-000000000002",
    email: "formateur@ehslynx.com",
    password_hash: "FormateurLynx@2026",
    first_name: "Formateur",
    last_name: "Référent",
    phone: "+226 05 18 18 81",
    organization: "EHS LYNX AFRIK",
    job_title: "Formateur Référent Hygiène du Travail",
    country: "Burkina Faso",
    role: "instructor",
    email_verified: true,
    consent_privacy_policy: true,
    is_active: true,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "00000000-0000-0000-0000-000000000003",
    email: "apprenant@ehslynx.com",
    password_hash: "ApprenantLynx@2026",
    first_name: "Moussa",
    last_name: "Ouédraogo",
    phone: "+226 70 00 00 00",
    organization: "Secteur Industriel BF",
    job_title: "Ingénieur QHSE",
    country: "Burkina Faso",
    role: "learner",
    email_verified: true,
    consent_privacy_policy: true,
    is_active: true,
    created_at: NOW,
    updated_at: NOW,
  },
];

export const INITIAL_INSTRUCTORS: Instructor[] = [
  {
    id: INITIAL_INSTRUCTOR_ID,
    profile_id: "00000000-0000-0000-0000-000000000002",
    full_name: "Formateur Référent EHS LYNX AFRIK (Configurable dans l'Admin)",
    title: "Expert en Hygiène Industrielle, Métrologie & Prévention SST",
    qualifications:
      "Qualifications et accréditations officielles paramétrables par l'administrateur dans le module Formateurs.",
    short_bio:
      "Formateur principal associé aux 8 modules du catalogue initial LYNX ACADEMY. Toutes ses informations nominatives sont éditables depuis l'administration.",
    full_bio:
      "Conformément aux exigences de transparence pédagogique de LYNX ACADEMY, cette fiche formateur ne contient aucune identité ou accréditation inventée. L'administrateur d'EHS LYNX AFRIK peut renseigner et mettre à jour à tout moment les nom, prénoms, photographie, titres académiques et références professionnelles exactes du formateur référent ainsi qu'ajouter de nouveaux formateurs.",
    expertise_areas: [
      "Hygiène industrielle & du travail",
      "Métrologie des agents chimiques et physiques",
      "Systèmes de ventilation et contrôle des expositions",
      "Ambiances thermiques, bruit et ergonomie",
    ],
    photo_url: "/images/logo-ehslynxafrik-compact.png",
    is_active: true,
    updated_at: NOW,
  },
];

const DEFAULT_FAQ = [
  {
    question: "Comment s'inscrire à cette formation ?",
    answer:
      "Cliquez sur le bouton « S'inscrire à cette formation ». Si vous n'avez pas encore de compte, vous pourrez le créer en moins d'une minute, puis finaliser votre inscription sans perdre votre sélection.",
  },
  {
    question: "Comment payer les frais d'inscription (150 000 FCFA) ?",
    answer:
      "Le règlement s'effectue de manière sécurisée par Orange Money Burkina Faso. L'accès pédagogique est activé dès confirmation officielle de la transaction par le serveur.",
  },
  {
    question: "Peut-on suivre la formation à distance ?",
    answer:
      "Selon la session programmée par l'administration, la formation peut être dispensée en présentiel, en distanciel ou en format hybride, avec accès continu aux supports et exercices dans votre espace apprenant.",
  },
  {
    question: "Quels documents seront fournis ?",
    answer:
      "Vous accédez aux supports de cours structurés par chapitre, aux guides méthodologiques autorisés et aux fiches d'exercices pratiques via le lecteur LMS et la bibliothèque numérique.",
  },
  {
    question: "Comment obtenir le certificat officiel correspondant ?",
    answer:
      "Attention : l'inscription ou le suivi du cours ne génère jamais automatiquement un certificat officiel OHTA. Les examens, résultats et certificats officiels suivent strictement les procédures définies par OHTA. Une fois le résultat officiel confirmé, le certificat officiel est enregistré et mis à disposition dans votre espace.",
  },
];

const DEFAULT_AUDIENCE = [
  "Professionnels de la santé et sécurité au travail (SST)",
  "Responsables et animateurs QHSE / HSE",
  "Hygiénistes du travail et techniciens en métrologie",
  "Ingénieurs d'exploitation minière, industrielle et énergétique",
  "Médecins du travail et infirmiers en santé au travail",
];

function createOhtaCourse(params: {
  id: string;
  code: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  level: "Fondamental" | "Intermédiaire";
  ohta_track_type: "foundation" | "core_mandatory" | "intermediate_optional";
  objectives: string[];
  prerequisites: string[];
  certification_info: string;
}): Course {
  return {
    id: params.id,
    code: params.code,
    slug: params.slug,
    title: params.title,
    subtitle: params.subtitle,
    description: params.description,
    category_name: "Hygiène du travail (Filière OHTA)",
    level: params.level,
    language: "Français",
    modality: "Hybride",
    duration_label: "À définir selon la session programmée par l'administration",
    price_xof: 150000,
    currency: "XOF",
    is_free: false,
    is_ohta_module: true,
    ohta_track_type: params.ohta_track_type,
    instructor_id: INITIAL_INSTRUCTOR_ID,
    cover_image_url: "/images/favicon-lynxacademy-grand.fw.png",
    target_audience: DEFAULT_AUDIENCE,
    prerequisites: params.prerequisites,
    learning_objectives: params.objectives,
    evaluation_modalities: {
      evaluation_type:
        "Quiz formatifs internes sur LYNX ACADEMY + Examen officiel selon le dispositif OHTA applicable.",
      participation_conditions:
        "Participation active aux modules théoriques, études de cas et travaux dirigés de métrologie ou d'évaluation.",
      passing_criteria:
        "Validation des évaluations internes LYNX ACADEMY (70 %) et réussite à l'évaluation officielle selon les règles OHTA en vigueur.",
      certificate_nature:
        "Distinction stricte entre le suivi pédagogique sur LYNX ACADEMY et le certificat officiel de module OHTA délivré selon la procédure officielle.",
      certificate_procedure:
        "Après confirmation officielle des résultats d'examen selon les procédures OHTA, la référence officielle et le certificat autorisé sont enregistrés dans l'espace apprenant.",
    },
    certification_info: params.certification_info,
    financing_info:
      "Possibilité de prise en charge individuelle ou par l'employeur (facture proforma et convention de formation disponibles sur demande auprès d'EHS LYNX AFRIK).",
    faq: DEFAULT_FAQ,
    is_featured: true,
    status: "published",
    seo_title: `${params.code} — ${params.title} | LYNX ACADEMY`,
    seo_description: params.subtitle,
    created_at: NOW,
    updated_at: NOW,
  };
}

export const INITIAL_COURSES: Course[] = [
  createOhtaCourse({
    id: "10000000-0000-0000-0000-000000000201",
    code: "OHTA201",
    slug: "ohta201-principes-de-base-en-hygiene-du-travail",
    title: "Principes de base en hygiène du travail",
    subtitle:
      "Socle fondamental pour identifier, évaluer et maîtriser les facteurs de risque professionnels pour la santé des travailleurs.",
    description:
      "Le module OHTA201 introduit les principes fondamentaux de l'hygiène du travail. Il permet aux participants d'acquérir une vision globale des dangers chimiques, physiques, biologiques et ergonomiques présents en milieu professionnel, ainsi que des méthodes d'évaluation et de prévention reconnues internationalement.",
    level: "Fondamental",
    ohta_track_type: "foundation",
    objectives: [
      "Comprendre le rôle de l'hygiène du travail dans la prévention des maladies professionnelles",
      "Identifier les grandes familles de dangers (chimiques, physiques, biologiques, ergonomiques)",
      "Connaître les voies d'exposition et les principes d'évaluation des risques pour la santé",
      "Appliquer la hiérarchie des mesures de maîtrise des expositions en entreprise",
    ],
    prerequisites: [
      "Aucun prérequis formel n'est exigé pour ce module fondamental.",
    ],
    certification_info:
      "Module fondamental OHTA201. Attention : ce module constitue une excellente base mais ne compte pas parmi les six (6) modules intermédiaires exigés pour l'éligibilité au diplôme international ICertOHTA.",
  }),
  createOhtaCourse({
    id: "10000000-0000-0000-0000-000000000501",
    code: "OHTA501",
    slug: "ohta501-metrologie-substances-dangereuses",
    title: "Métrologie des substances dangereuses",
    subtitle:
      "Méthodologies d'échantillonnage, de prélèvement atmosphérique et d'analyse de l'exposition aux agents chimiques et poussières.",
    description:
      "Le module OHTA501 forme les professionnels à la conception et à la mise en œuvre de campagnes de mesurage des substances dangereuses (gaz, vapeurs, aérosols, poussières inhalables et alvéolaires) sur les lieux de travail, ainsi qu'à l'interprétation rigoureuse des résultats par rapport aux Valeurs Limites d'Exposition Professionnelle (VLEP).",
    level: "Intermédiaire",
    ohta_track_type: "core_mandatory",
    objectives: [
      "Élaborer une stratégie d'échantillonnage représentative des groupes d'exposition homogènes (GEH)",
      "Sélectionner et étalonner les pompes de prélèvement, cyclones, cassettes et supports de collecte",
      "Réaliser des prélèvements individuels et d'ambiance selon les normes de référence",
      "Calculer les concentrations pondérées dans le temps (TWA/VME) et interpréter les résultats",
    ],
    prerequisites: [
      "Connaissances de base en hygiène du travail (type OHTA201) ou expérience pratique en SST / chimie industrielle.",
    ],
    certification_info:
      "Module intermédiaire OBLIGATOIRE (1/4) dans le cadre du parcours d'éligibilité au diplôme international ICertOHTA, sous réserve de réussite à l'examen officiel selon les règles OHTA.",
  }),
  createOhtaCourse({
    id: "10000000-0000-0000-0000-000000000503",
    code: "OHTA503",
    slug: "ohta503-metrologie-du-bruit-et-ses-effets-sur-la-sante",
    title: "Métrologie du Bruit et ses effets sur la santé",
    subtitle:
      "Évaluation acoustique, sonométrie, dosimétrie, effets auditifs et programme de préservation de l'audition en milieu professionnel.",
    description:
      "Le module OHTA503 approfondit la physique du son, l'anatomie et la physiologie de l'audition, l'utilisation professionnelle des sonomètres intégrateurs et des dosimètres de bruit, ainsi que l'élaboration de plans d'action techniques et organisationnels pour réduire l'exposition sonore.",
    level: "Intermédiaire",
    ohta_track_type: "core_mandatory",
    objectives: [
      "Maîtriser les grandeurs acoustiques (dB(A), dB(C), Lep,d, niveaux de crête et spectres fréquentiels)",
      "Réaliser des mesurages de bruit conformes par sonométrie et dosimétrie individuelle",
      "Évaluer les risques de surdité professionnelle et les effets extra-auditifs du bruit",
      "Définir des solutions techniques d'insonorisation et sélectionner les protecteurs individuels contre le bruit (PICB)",
    ],
    prerequisites: [
      "Notions fondamentales en hygiène du travail et calculs scientifiques de base.",
    ],
    certification_info:
      "Module intermédiaire OBLIGATOIRE (2/4) dans le cadre du parcours d'éligibilité au diplôme international ICertOHTA, sous réserve de réussite à l'examen officiel selon les règles OHTA.",
  }),
  createOhtaCourse({
    id: "10000000-0000-0000-0000-000000000505",
    code: "OHTA505",
    slug: "ohta505-controle-des-substances-dangereuses",
    title: "Contrôle des substances dangereuses",
    subtitle:
      "Ingénierie de la prévention, ventilation industrielle, captage à la source et maîtrise opérationnelle des agents chimiques.",
    description:
      "Le module OHTA505 porte sur la mise en œuvre concrète de la hiérarchie des mesures de prévention face aux risques chimiques : substitution, modification des procédés, confinement, conception et vérification des systèmes de ventilation locale par aspiration (VLA) et gestion des équipements de protection respiratoire.",
    level: "Intermédiaire",
    ohta_track_type: "core_mandatory",
    objectives: [
      "Appliquer les principes de prévention intrinsèque et de maîtrise technique des émissions",
      "Évaluer l'efficacité des hottes, sorbonnes et réseaux de ventilation locale par aspiration (VLA)",
      "Mesurer les vitesses d'air, débits et pressions statiques pour diagnostiquer une installation",
      "Mettre en place un programme structuré de protection respiratoire et d'essais d'ajustement",
    ],
    prerequisites: [
      "Connaissances en hygiène industrielle (OHTA201 ou OHTA501 recommandé).",
    ],
    certification_info:
      "Module intermédiaire OBLIGATOIRE (3/4) dans le cadre du parcours d'éligibilité au diplôme international ICertOHTA, sous réserve de réussite à l'examen officiel selon les règles OHTA.",
  }),
  createOhtaCourse({
    id: "10000000-0000-0000-0000-000000000507",
    code: "OHTA507",
    slug: "ohta507-effets-des-substances-dangereuses-sur-la-sante",
    title: "Effets des substances dangereuses sur la santé",
    subtitle:
      "Toxicologie industrielle, relations dose-effet, organes cibles, surveillance biologique et évaluation des risques sanitaires.",
    description:
      "Le module OHTA507 étudie le devenir des substances toxiques dans l'organisme (absorption, distribution, métabolisme, excrétion), leurs effets aigus et chroniques sur les principaux organes cibles, ainsi que l'articulation entre métrologie atmosphérique, surveillance biologique de l'exposition (SBE) et surveillance médicale.",
    level: "Intermédiaire",
    ohta_track_type: "core_mandatory",
    objectives: [
      "Comprendre les mécanismes toxicocinétiques et toxicodynamiques des xénobiotiques",
      "Identifier les effets pathologiques sur les systèmes respiratoire, nerveux, hépatique, rénal et cutané",
      "Exploiter les données toxicologiques, fiches de données de sécurité (FDS) et valeurs limites biologiques",
      "Interpréter les résultats d'évaluation des risques chimiques pour orienter la prévention médicale et technique",
    ],
    prerequisites: [
      "Connaissances de base en hygiène du travail ou en sciences de la santé / sécurité industrielle.",
    ],
    certification_info:
      "Module intermédiaire OBLIGATOIRE (4/4) dans le cadre du parcours d'éligibilité au diplôme international ICertOHTA, sous réserve de réussite à l'examen officiel selon les règles OHTA.",
  }),
  createOhtaCourse({
    id: "10000000-0000-0000-0000-000000000502",
    code: "OHTA502",
    slug: "ohta502-ambiances-thermiques",
    title: "Ambiances thermiques",
    subtitle:
      "Évaluation de la contrainte thermique (chaleur et froid), indices WBGT, thermorégulation et prévention en climat chaud ou froid.",
    description:
      "Particulièrement pertinent pour le contexte climatique et minier d'Afrique de l'Ouest, le module OHTA502 couvre l'équilibre thermique du corps humain, la mesure des paramètres environnementaux (température sèche, humide, globe noir, vitesse de l'air), le calcul de l'indice WBGT et l'organisation sécurisée du travail à la chaleur ou au froid.",
    level: "Intermédiaire",
    ohta_track_type: "intermediate_optional",
    objectives: [
      "Analyser les mécanismes physiologiques de thermorégulation et les pathologies liées à la chaleur et au froid",
      "Utiliser l'instrumentation de mesure thermique et déterminer l'indice WBGT et l'astreinte thermique",
      "Organiser les régimes travail-repos, l'acclimatation et l'hydratation des équipes exposées",
      "Concevoir des mesures techniques de réduction du rayonnement thermique et d'amélioration de la ventilation",
    ],
    prerequisites: [
      "Connaissances fondamentales en hygiène du travail ou prévention SST.",
    ],
    certification_info:
      "Module intermédiaire OPTIONNEL admissible pour le parcours ICertOHTA (2 modules optionnels requis en complément des 4 modules obligatoires).",
  }),
  createOhtaCourse({
    id: "10000000-0000-0000-0000-000000000504",
    code: "OHTA504",
    slug: "ohta504-amiante-et-autres-particules-fibreuses",
    title: "L'amiante et autres particules fibreuses",
    subtitle:
      "Identification des matériaux amiantés, prélèvement sur filtre, microscopie de comptage des fibres et gestion des chantiers.",
    description:
      "Le module OHTA504 traite des risques sanitaires graves liés à l'inhalation des fibres d'amiante et des fibres minérales artificielles (FMA). Il détaille le repérage dans les bâtiments et installations industrielles, les méthodes normalisées d'échantillonnage et de comptage des fibres, ainsi que les procédures strictes de confinement et de décontamination.",
    level: "Intermédiaire",
    ohta_track_type: "intermediate_optional",
    objectives: [
      "Distinguer les différents types d'amiante (chrysotile, amphiboles) et autres fibres industrielles",
      "Mettre en œuvre les stratégies de repérage, de prélèvement d'air et de préparation d'échantillons",
      "Comprendre les méthodes d'analyse et de comptage des fibres (MOCP, MEB, MET)",
      "Contrôler les confinements, dépressions, sas de décontamination et déchets sur chantier amiante",
    ],
    prerequisites: [
      "Notions de métrologie des polluants atmosphériques (OHTA501 recommandé).",
    ],
    certification_info:
      "Module intermédiaire OPTIONNEL admissible pour le parcours ICertOHTA (2 modules optionnels requis en complément des 4 modules obligatoires).",
  }),
  createOhtaCourse({
    id: "10000000-0000-0000-0000-000000000506",
    code: "OHTA506",
    slug: "ohta506-essentiel-de-l-ergonomie",
    title: "L'essentiel de l'ergonomie",
    subtitle:
      "Analyse des situations de travail, prévention des troubles musculo-squelettiques (TMS), manutention et conception des postes.",
    description:
      "Le module OHTA506 permet d'acquérir les outils méthodologiques d'évaluation des facteurs de risque biomécaniques, environnementaux et organisationnels. Il prépare les préventeurs à analyser les postures, les efforts répétitifs, la manutention manuelle de charges et l'aménagement des postes industriels et de bureau.",
    level: "Intermédiaire",
    ohta_track_type: "intermediate_optional",
    objectives: [
      "Identifier les facteurs de risque de troubles musculo-squelettiques (TMS) et de fatigue professionnelle",
      "Utiliser des grilles d'évaluation ergonomique reconnues pour la manutention et le travail répétitif",
      "Appliquer les données anthropométriques à la conception et à l'adaptation des postes de travail",
      "Formuler des recommandations ergonomiques durables alliant santé des opérateurs et efficacité",
    ],
    prerequisites: [
      "Aucun prérequis technique strict ; expérience en prévention SST souhaitée.",
    ],
    certification_info:
      "Module intermédiaire OPTIONNEL admissible pour le parcours ICertOHTA (2 modules optionnels requis en complément des 4 modules obligatoires).",
  }),
];

export const INITIAL_CHAPTERS: Chapter[] = INITIAL_COURSES.flatMap((course) => [
  {
    id: `chap-1-${course.code.toLowerCase()}`,
    course_id: course.id,
    title: `Chapitre 1 — Fondements et cadre méthodologique (${course.code})`,
    description: `Introduction structurée aux concepts clés, terminologies et enjeux opérationnels du module ${course.code} - ${course.title}.`,
    objectives: [
      "Comprendre le périmètre technique et réglementaire du module",
      "Identifier les situations d'exposition prioritaires sur le terrain",
    ],
    estimated_duration: "6 heures",
    position: 1,
    is_published: true,
    lessons: [
      {
        id: `lesson-1-1-${course.code.toLowerCase()}`,
        chapter_id: `chap-1-${course.code.toLowerCase()}`,
        course_id: course.id,
        title: `1.1 Introduction et enjeux de prévention (${course.code})`,
        summary:
          "Présentation des objectifs pédagogiques, du contexte industriel et de la démarche structurée d'évaluation.",
        content_markdown: `### Bienvenue dans le module ${course.code} : ${course.title}\n\nCe premier volet pose les bases méthodologiques indispensables à la pratique professionnelle en hygiène du travail.\n\n#### Points clés étudiés :\n1. **Anticipation et reconnaissance** des facteurs de risque sur le terrain.\n2. **Hiérarchisation des priorités** selon la gravité des effets sanitaires et la fréquence d'exposition.\n3. **Traçabilité documentaire** et communication avec les équipes pluridisciplinaires (QHSE, médecine du travail, direction technique).`,
        video_url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        resources: [
          {
            title: `Syllabus & Plan d'étude ${course.code} (PDF)`,
            type: "PDF",
            url: `/api/library/download?code=${course.code}`,
          },
        ],
        exercise_instructions:
          "Identifiez dans votre organisation ou sur un site industriel de référence trois situations de travail concernées par la thématique de ce module et décrivez les dangers associés.",
        duration_minutes: 45,
        position: 1,
        is_preview: true,
        is_published: true,
      },
      {
        id: `lesson-1-2-${course.code.toLowerCase()}`,
        chapter_id: `chap-1-${course.code.toLowerCase()}`,
        course_id: course.id,
        title: `1.2 Paramètres critiques et référentiels d'évaluation`,
        summary:
          "Étude des grandeurs mesurables, des valeurs limites de référence et de l'interprétation opérationnelle.",
        content_markdown: `### Paramètres et valeurs de référence (${course.code})\n\nCette leçon réservée aux apprenants inscrits détaille les protocoles d'évaluation quantitative et qualitative.\n\n- Constitution de Groupes d'Exposition Homogène (GEH)\n- Analyse critique des conditions opératoires réelles\n- Comparaison rigoureuse aux valeurs limites applicables`,
        resources: [
          {
            title: `Grille d'observation de terrain ${course.code}`,
            type: "Guide",
            url: `/api/library/download?code=${course.code}-grid`,
          },
        ],
        exercise_instructions:
          "Complétez la fiche d'analyse d'exposition à partir du relevé de terrain fourni dans le support.",
        duration_minutes: 60,
        position: 2,
        is_preview: false,
        is_published: true,
      },
    ],
  },
  {
    id: `chap-2-${course.code.toLowerCase()}`,
    course_id: course.id,
    title: `Chapitre 2 — Métrologie, instrumentation et maîtrise des risques (${course.code})`,
    description:
      "Application pratique des techniques de mesurage, vérification de l'étalonnage et mise en place des mesures de prévention collective et individuelle.",
    objectives: [
      "Mettre en œuvre les instruments et protocoles de mesurage avec rigueur",
      "Concevoir un plan d'action hiérarchisé (substitution, technique, organisationnel, EPI)",
    ],
    estimated_duration: "8 heures",
    position: 2,
    is_published: true,
    lessons: [
      {
        id: `lesson-2-1-${course.code.toLowerCase()}`,
        chapter_id: `chap-2-${course.code.toLowerCase()}`,
        course_id: course.id,
        title: `2.1 Protocole de mesurage et assurance qualité`,
        summary:
          "Préparation de la chaîne de mesure, étalonnage avant et après prélèvement et prévention des biais.",
        content_markdown: `### Protocole opératoire et maîtrise de la qualité\n\nLa fiabilité d'une décision de prévention repose sur la qualité irréprochable des données recueillies sur le terrain.\n\n1. Vérification métrologique avant départ sur site\n2. Positionnement correct des capteurs sur l'opérateur\n3. Rédaction de la fiche de suivi d'échantillonnage et chaîne de traçabilité`,
        resources: [],
        exercise_instructions:
          "Vérifiez la validité d'une campagne de prélèvement et calculez l'exposition quotidienne à partir des données brutes.",
        duration_minutes: 60,
        position: 1,
        is_preview: false,
        is_published: true,
      },
      {
        id: `lesson-2-2-${course.code.toLowerCase()}`,
        chapter_id: `chap-2-${course.code.toLowerCase()}`,
        course_id: course.id,
        title: `2.2 Solutions de prévention et synthèse opérationnelle`,
        summary:
          "Élaboration de recommandations concrètes et suivi de l'efficacité des mesures correctives.",
        content_markdown: `### Maîtrise durable du risque (${course.code})\n\nNous appliquons systématiquement le principe STOP :\n- **S**ubstitution / Suppression du danger à la source\n- **T**echniques d'ingénierie (captage à la source, encoffrement, isolation)\n- **O**rganisation du travail et réduction des durées d'exposition\n- **P**rotection individuelle adaptée et vérifiée`,
        resources: [],
        exercise_instructions:
          "Rédigez une note de synthèse destinée à la direction d'un site industriel avec 3 recommandations prioritaires.",
        duration_minutes: 50,
        position: 2,
        is_preview: false,
        is_published: true,
      },
    ],
  },
]);

export const INITIAL_QUIZZES: Quiz[] = INITIAL_COURSES.map((course) => ({
  id: `quiz-${course.code.toLowerCase()}`,
  course_id: course.id,
  title: `Quiz d'évaluation interne LYNX ACADEMY — ${course.code}`,
  description:
    "Évaluation formative interne permettant de vérifier l'acquisition des concepts clés. Note : Ce quiz interne ne remplace pas l'examen officiel OHTA.",
  passing_score_percent: 70,
  max_attempts: 3,
  is_published: true,
  questions: [
    {
      id: `q1-${course.code.toLowerCase()}`,
      question: `Dans la hiérarchie des mesures de prévention appliquée au module ${course.code}, quelle action doit toujours être privilégiée en premier lieu ?`,
      options: [
        "La distribution immédiate d'équipements de protection individuelle (EPI)",
        "L'élimination ou la substitution du danger à la source, suivie des mesures techniques collectives",
        "L'affichage de consignes de sécurité à l'entrée de l'atelier",
        "La réduction du temps de pause des opérateurs",
      ],
      correct_index: 1,
      explanation:
        "La hiérarchie des mesures de maîtrise impose de privilégier d'abord l'élimination/substitution et les protections collectives techniques avant les mesures administratives et les EPI.",
    },
    {
      id: `q2-${course.code.toLowerCase()}`,
      question:
        "Pourquoi constitue-t-on des Groupes d'Exposition Homogène (GEH) lors d'une évaluation en hygiène du travail ?",
      options: [
        "Pour regrouper les travailleurs subissant des profils d'exposition similaires afin d'optimiser la représentativité de l'échantillonnage",
        "Pour éviter de réaliser des mesures sur le terrain",
        "Uniquement pour des raisons comptables et administratives",
        "Pour remplacer le suivi médical individuel",
      ],
      correct_index: 0,
      explanation:
        "Un GEH regroupe des opérateurs exécutant des tâches comparables dans un environnement similaire, permettant une évaluation statistique représentative.",
    },
    {
      id: `q3-${course.code.toLowerCase()}`,
      question:
        "Quelle est la règle applicable concernant l'obtention d'un certificat officiel OHTA ?",
      options: [
        "Le certificat officiel OHTA est généré automatiquement dès le paiement du module",
        "Un simple quiz interne suffit à délivrer le diplôme international ICertOHTA",
        "Le certificat officiel OHTA dépend exclusivement de la réussite à l'examen officiel selon les règles et procédures OHTA en vigueur",
        "Aucune évaluation n'est requise",
      ],
      correct_index: 2,
      explanation:
        "Les certificats officiels OHTA et le diplôme ICertOHTA obéissent strictement aux procédures d'examen officielles OHTA et ne sont jamais générés automatiquement.",
    },
  ],
}));

export const INITIAL_WEBINARS: Webinar[] = [
  {
    id: "20000000-0000-0000-0000-000000000001",
    slug: "webinaire-strategie-metrologie-poussieres-secteur-minier",
    title:
      "Stratégies de métrologie des poussières et silice cristalline en milieu minier et industriel",
    description:
      "Webinaire technique animé par EHS LYNX AFRIK consacré aux bonnes pratiques de prélèvement atmosphérique, au choix des cyclones et à la maîtrise de l'exposition aux poussières alvéolaires.",
    topic: "Métrologie & Hygiène Industrielle",
    speaker_name: "Équipe Technique EHS LYNX AFRIK",
    speaker_title: "Spécialistes en Hygiène Industrielle & Environnementale",
    cover_image_url: "/images/logo-ehslynxafrik-compact.png",
    scheduled_at: undefined, // Renseigné et modifiable par l'administrateur sans calendrier fictif imposé
    timezone: "Africa/Ouagadougou",
    duration_minutes: 90,
    max_capacity: 100,
    seats_taken: 0,
    is_free: true,
    price_xof: 0,
    status: "published",
    zoom_meeting_url: "https://zoom.us/j/ehslynx-webinaire-1",
    zoom_meeting_passcode: "LYNX2026",
    created_at: NOW,
  },
  {
    id: "20000000-0000-0000-0000-000000000002",
    slug: "atelier-pratique-contraintes-thermiques-wbgt-afrique-ouest",
    title:
      "Atelier spécialisé : Évaluation de la contrainte thermique (WBGT) et plan de prévention fortes chaleurs",
    description:
      "Session interactive approfondie sur le mesurage des ambiances thermiques chaudes, l'acclimatation des travailleurs et l'organisation sécurisée des chantiers exposés.",
    topic: "Ambiances Physiques & SST",
    speaker_name: "Formateur Référent EHS LYNX AFRIK",
    speaker_title: "Expert Hygiène du Travail",
    cover_image_url: "/images/favicon-lynxacademy-grand.fw.png",
    scheduled_at: undefined,
    timezone: "Africa/Ouagadougou",
    duration_minutes: 120,
    max_capacity: 50,
    seats_taken: 0,
    is_free: false,
    price_xof: 25000,
    status: "published",
    zoom_meeting_url: "https://zoom.us/j/ehslynx-webinaire-2",
    zoom_meeting_passcode: "WBGT2026",
    created_at: NOW,
  },
];

export const INITIAL_LIBRARY_RESOURCES: LibraryResource[] = [
  {
    id: "30000000-0000-0000-0000-000000000001",
    slug: "guide-presentation-parcours-ohta-et-icertohta",
    title:
      "Guide d'orientation : Comprendre les modules OHTA et le parcours international ICertOHTA",
    description:
      "Document explicatif détaillant l'articulation entre le module fondamental OHTA201, les 4 modules intermédiaires obligatoires (501, 503, 505, 507) et les modules optionnels (502, 504, 506).",
    category: "Filière OHTA & Certification",
    resource_type: "Guide technique",
    author_or_organization: "EHS LYNX AFRIK — LYNX ACADEMY",
    published_date: "2026",
    keywords: ["OHTA", "ICertOHTA", "Hygiène du travail", "Parcours"],
    language: "Français",
    file_or_link_url: "/api/library/30000000-0000-0000-0000-000000000001",
    access_level: "public",
    usage_rights: "Consultation publique autorisée — EHS LYNX AFRIK",
    download_count: 14,
    created_at: NOW,
  },
  {
    id: "30000000-0000-0000-0000-000000000002",
    slug: "fiche-methodologique-groupes-exposition-homogene-geh",
    title:
      "Fiche méthodologique : Structurer les Groupes d'Exposition Homogène (GEH) en entreprise",
    description:
      "Outil pratique pour les responsables QHSE et hygiénistes du travail souhaitant planifier leurs campagnes d'échantillonnage atmosphérique et acoustique.",
    category: "Métrologie & Échantillonnage",
    resource_type: "Document PDF",
    author_or_organization: "EHS LYNX AFRIK",
    published_date: "2026",
    keywords: ["GEH", "Échantillonnage", "Métrologie", "OHTA501"],
    language: "Français",
    file_or_link_url: "/api/library/30000000-0000-0000-0000-000000000002",
    access_level: "authenticated",
    usage_rights: "Réservé aux membres disposant d'un compte gratuit LYNX ACADEMY",
    download_count: 8,
    created_at: NOW,
  },
  {
    id: "30000000-0000-0000-0000-000000000003",
    slug: "cahier-calculs-metrologie-substances-dangereuses-ohta501",
    title:
      "Cahier d'exercices et feuilles de calcul : Métrologie des substances dangereuses (OHTA501)",
    description:
      "Support pédagogique complet comprenant des cas pratiques de calcul de débits, volumes prélevés et concentrations pondérées sur 8 heures (VME/TWA).",
    category: "Supports de cours",
    resource_type: "Support pédagogique",
    author_or_organization: "EHS LYNX AFRIK — Pôle Pédagogique",
    published_date: "2026",
    keywords: ["OHTA501", "Calculs", "TWA", "VLEP", "Exercices"],
    language: "Français",
    file_or_link_url: "/api/library/30000000-0000-0000-0000-000000000003",
    access_level: "enrolled_course",
    required_course_id: "10000000-0000-0000-0000-000000000501",
    usage_rights:
      "Strictement réservé aux apprenants inscrits et confirmés au module OHTA501",
    download_count: 5,
    created_at: NOW,
  },
  {
    id: "30000000-0000-0000-0000-000000000004",
    slug: "guide-interne-animation-pedagogique-formateurs",
    title:
      "Référentiel interne d'animation pédagogique et d'évaluation des travaux pratiques",
    description:
      "Protocole interne destiné aux formateurs et administrateurs d'EHS LYNX AFRIK pour l'encadrement des sessions de travaux dirigés.",
    category: "Ingénierie Pédagogique",
    resource_type: "Manuel",
    author_or_organization: "Direction Pédagogique EHS LYNX AFRIK",
    published_date: "2026",
    keywords: ["Formateurs", "Encadrement", "Qualité"],
    language: "Français",
    file_or_link_url: "/api/library/30000000-0000-0000-0000-000000000004",
    access_level: "admin_or_instructor",
    usage_rights: "Accès restreint aux formateurs et administrateurs autorisés",
    download_count: 2,
    created_at: NOW,
  },
];

export const INITIAL_NEWS_POSTS: NewsPost[] = [
  {
    id: "40000000-0000-0000-0000-000000000001",
    slug: "lancement-officiel-plateforme-numerique-lynx-academy",
    title:
      "LYNX ACADEMY : EHS LYNX AFRIK déploie sa plateforme numérique dédiée à l'hygiène industrielle et à la SST",
    excerpt:
      "Découvrez notre nouvel environnement numérique conçu pour faciliter l'accès aux 8 modules du catalogue OHTA, aux webinaires techniques et à notre bibliothèque de ressources en Afrique francophone.",
    content:
      "EHS LYNX AFRIK met à la disposition des entreprises et des professionnels de la prévention la plateforme LYNX ACADEMY. Conçue selon une approche mobile-first adaptée aux réalités du Burkina Faso et de la sous-région, elle permet de s'inscrire aux formations professionnelles, de suivre sa progression pédagogique et de préparer rigoureusement les parcours de qualification en hygiène du travail.",
    category: "Vie institutionnelle",
    cover_image_url: "/images/favicon-lynxacademy-grand.fw.png",
    is_published: true,
    published_at: NOW,
  },
  {
    id: "40000000-0000-0000-0000-000000000002",
    slug: "importance-metrologie-exposition-professionnelle-industries-burkina",
    title:
      "Pourquoi la métrologie des expositions professionnelles devient incontournable pour les industries et mines en Afrique de l'Ouest",
    excerpt:
      "Du mesurage du bruit (OHTA503) au contrôle des substances dangereuses (OHTA501 & OHTA505), retour sur les meilleures pratiques d'évaluation objective des risques sanitaires.",
    content:
      "La prévention efficace des maladies professionnelles repose sur des données mesurées et vérifiables. Sans métrologie rigoureuse des poussières, gaz, vapeurs, niveaux sonores ou contraintes thermiques, les décisions d'investissement en équipements de protection collective ou individuelle restent empiriques. Les formations techniques dispensées par EHS LYNX AFRIK outillent les équipes HSE pour structurer ces démarches sur le terrain.",
    category: "Expertise Technique",
    cover_image_url: "/images/logo-ehslynxafrik-compact.png",
    is_published: true,
    published_at: NOW,
  },
];

export function createInitialDatabaseState(): DatabaseSchema {
  return {
    profiles: structuredClone(INITIAL_PROFILES),
    instructors: structuredClone(INITIAL_INSTRUCTORS),
    courses: structuredClone(INITIAL_COURSES),
    course_sessions: [], // Aucun calendrier fictif n'est publié initialement ; programmable par l'admin
    chapters: structuredClone(INITIAL_CHAPTERS),
    quizzes: structuredClone(INITIAL_QUIZZES),
    quiz_attempts: [],
    orders: [],
    payments: [],
    payment_events: [],
    enrollments: [],
    certificates: [],
    webinars: structuredClone(INITIAL_WEBINARS),
    webinar_registrations: [],
    library_resources: structuredClone(INITIAL_LIBRARY_RESOURCES),
    news_posts: structuredClone(INITIAL_NEWS_POSTS),
    site_settings: structuredClone(INITIAL_SITE_SETTINGS),
    notifications: [],
    audit_logs: [
      {
        id: "50000000-0000-0000-0000-000000000001",
        actor_email: "system@ehslynx.com",
        actor_role: "admin",
        action: "SYSTEM_INITIALIZED",
        entity_type: "database",
        details: {
          message:
            "Initialisation du catalogue officiel LYNX ACADEMY avec les 8 modules OHTA à 150 000 FCFA.",
        },
        created_at: NOW,
      },
    ],
  };
}
