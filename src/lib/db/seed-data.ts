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
  motto: "Labor - Disciplina - Honestas",
  hero_title:
    "La plate-forme d'excellence de formation et d'information en hygiène industrielle et environnementale",
  hero_subtitle: "",
  hero_primary_cta: "Programme iCertOHTA",
  hero_secondary_cta: "Master Classes & Webinaires",
  institution_presentation:
    "EHS LYNX AFRIK est un cabinet et organisme de référence spécialisé en hygiène industrielle et hygiène environnementale au Burkina Faso et en Afrique francophone. À travers LYNX ACADEMY, nous accompagnons les entreprises minières, industrielles, énergétiques et de services ainsi que les spécialistes dans le renforcement opérationnel des compétences et la maîtrise des expositions professionnelles et environnementales.",
  contact_address: "02 BP 5922 Ouagadougou 02, Burkina Faso",
  contact_email: "info@ehslynx.com",
  contact_phone_bf: "+226 05 18 18 81 / +226 63 62 71 71",
  contact_phone_int: "+1 646 269 8937",
  cancellation_policy:
    "Toute demande d'annulation ou de report d'inscription doit être formulée par écrit à info@ehslynx.com avant l'ouverture de la session. Les modalités de report sur une session ultérieure ou de remboursement s'appliquent conformément aux Conditions Générales de Vente d'EHS LYNX AFRIK.",
  social_links: {
    facebook: "https://web.facebook.com/EhsLynxAfrik",
    linkedin: "https://www.linkedin.com/company/ehs-lynx-afrik/",
    twitter: "https://x.com",
    youtube: "https://www.youtube.com/@EHSLYNX",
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
    first_name: "Dionibé",
    last_name: "SOMÉ",
    phone: "+226 05 18 18 81",
    organization: "EHS LYNX AFRIK",
    job_title: "CEO - EHS LYNX | Directeur Programme iCertOHTA",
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
    full_name: "Dionibé SOMÉ, PhDc, CIH, CSP, CPH, EDA",
    title:
      "Instructeur principal du Programme iCertOHTA – Zone Afrique Francophone | Manager Général, Consultant & Formateur Principal EHS LYNX AFRIK",
    qualifications:
      "Certifié en Hygiène Industrielle (CIH), en Sécurité au travail (CSP) et en Santé Publique environnementale (CPH) • Spécialiste inscrit au registre Exposure Decision Analysis (EDA) de l'AIHA • Ambassadeur plénipotentiaire d'AIHA pour le Burkina Faso et l'Afrique francophone",
    short_bio:
      "Instructeur principal du Programme iCertOHTA (Zone Afrique Francophone), Manager Général / Consultant et Formateur Principal à EHS LYNX AFRIK, Ambassadeur plénipotentiaire d'AIHA.",
    full_bio: "",
    expertise_areas: [
      "Hygiène Industrielle (CIH) & Programme iCertOHTA",
      "Analyse des données d'exposition professionnelle (AIHA EDA)",
      "Santé et Sécurité au Travail (CSP)",
      "Santé Publique Environnementale (CPH)",
    ],
    photo_url: "/images/dionibe-some.png",
    linkedin_url: "https://www.linkedin.com",
    email: "dsome.ehslynx@gmail.com | info@ehslynx.com",
    is_active: true,
    updated_at: NOW,
  },
  {
    id: "00000000-0000-0000-0000-000000000102",
    full_name: "Dr. Bertrand A.M. BATIONO, PhDc, PharmD, Msc Toxicology",
    title: "Toxicologue (Office de Santé des Travailleurs) | Instructeur Lynx Academy",
    qualifications:
      "Docteur en Pharmacie (PharmD) • Master en Toxicologie (spécialisé en toxicologie environnementale et en milieu de travail) • Doctorant en Toxicologie à l'Université Joseph Ki-Zerbo (Burkina Faso)",
    short_bio:
      "Toxicologue à l'Office de Santé des Travailleurs (OST), spécialisé en évaluation des expositions chimiques, surveillance biologique et prévention des risques chimiques.",
    full_bio:
      "Docteur en pharmacie et titulaire d'un Master en toxicologie (spécialisé en toxicologie environnementale et en milieu de travail), Bertrand Ange Marie BATIONO poursuit un doctorat en toxicologie à l'Université Joseph Ki-Zerbo du Burkina Faso. Toxicologue à l'Office de Santé des Travailleurs (OST), il intervient dans l'identification, l'évaluation des expositions, la surveillance biologique et la prévention des risques liés aux agents chimiques dans les secteurs industriel, minier, pétrolier et informel.",
    expertise_areas: [
      "Toxicologie générale, environnementale et professionnelle",
      "Toxicité des substances chimiques et mécanismes d'action toxique",
      "Identification et évaluation des risques chimiques",
      "Voies d'exposition et devenir des substances toxiques dans l'organisme",
      "Surveillance biologique de l'exposition professionnelle",
      "Effets des expositions chimiques sur la santé",
      "Prévention des risques chimiques en milieu professionnel",
    ],
    photo_url: "/images/bertrand-bationo.jpg",
    linkedin_url: "https://www.linkedin.com",
    email: "bertrandbationon@gmail.com",
    is_active: true,
    updated_at: NOW,
  },
  {
    id: "00000000-0000-0000-0000-000000000103",
    full_name: "Dr. Adama COULIBALY, PharmD, Msc Toxicology",
    title: "Instructeur Lynx Academy",
    qualifications: "Docteur en Pharmacie (PharmD), Master en Toxicologie",
    short_bio:
      "Instructeur Lynx Academy spécialisé en toxicologie et hygiène des substances dangereuses.",
    full_bio:
      "Biographie détaillée configurable par l'administrateur depuis le back-office (/admin > Formateurs).",
    expertise_areas: ["Toxicologie", "Substances dangereuses", "Hygiène environnementale"],
    linkedin_url: "https://www.linkedin.com",
    email: "info@ehslynx.com",
    is_active: true,
    updated_at: NOW,
  },
  {
    id: "00000000-0000-0000-0000-000000000104",
    full_name: "Dr Gilbert BAMA",
    title: "Médecin du Travail et BioToxicologue Industriel | Instructeur Lynx Academy",
    qualifications:
      "DES en Médecine du Travail, DES en Santé publique, Master II en Biotoxicologie Appliquée à la Santé, à l'Industrie et à l'Environnement • Certificat NEBOSH international, Certificat en Médecine Intégrative et Santé Environnementale, Certificat en Dommages corporels et Assurances",
    short_bio:
      "Expert Senior National en Santé et Environnement (N°01030B2026/CAEN) • Inscrit au Tableau des Experts du TGI de Ouagadougou (N°015 EXP-2026/MJ/CAO/GC).",
    full_bio:
      "Expert Senior National en Santé et Environnement (Pollution industrielle et nuisances environnementales) sous le N°01030B2026/CAEN de l'Agence pour la Promotion de l'Expertise Nationale, inscrit au Tableau des Experts auprès du Tribunal de Grande Instance (TGI) de Ouagadougou sous le N°015 EXP-2026/MJ/CAO/GC.",
    expertise_areas: [
      "Biotoxicologie industrielle & environnementale",
      "Pollution industrielle et nuisances environnementales",
      "Médecine du travail & Santé environnementale",
    ],
    linkedin_url: "https://www.linkedin.com",
    email: "gilbertbama@gmail.com",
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
  "Spécialistes en hygiène industrielle et hygiène environnementale",
  "Responsables et animateurs QHSE",
  "Hygiénistes industriels et techniciens en métrologie",
  "Ingénieurs d'exploitation minière, industrielle et énergétique",
  "Consultants et auditeurs en environnement industriel",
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
  price_xof: number;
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
    category_name: "Hygiène Industrielle",
    level: params.level,
    language: "Français",
    modality: "Hybride",
    duration_label: "À définir selon la session programmée par l'administration",
    price_xof: params.price_xof,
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
    title: "Principes de base de l'hygiène industrielle",
    subtitle:
      "Introduction aux concepts de base de l'hygiène industrielle et à l'approche méthodologique ARECC.",
    description:
      "Ce module propose une introduction complète aux concepts de base de l'hygiène industrielle : démarche ARECC (Anticipation, Reconnaissance, Évaluation, Contrôle et Communication), classes d'agents de risques, toxicologie industrielle essentielle et place de l'hygiéniste industriel dans l'approche pluridisciplinaire.",
    level: "Fondamental",
    ohta_track_type: "foundation",
    price_xof: 250000,
    objectives: [
      "Définir l'hygiène industrielle et son approche méthodologique (ARECC)",
      "Connaître le domaine d'application de l'hygiène industrielle : les classes des agents de risques (chimiques, physiques, biologiques) et les facteurs de risques ergonomiques et psychosociaux",
      "Connaître le rôle et l'importance de l'hygiène industrielle dans l'approche pluridisciplinaire en entreprise",
      "Connaître les concepts essentiels de toxicologie industrielle",
      "Comprendre la profession d'hygiéniste industriel : éthique, rôle et responsabilités, opportunités et avantages",
    ],
    prerequisites: [
      "Aucun prérequis formel n'est exigé pour ce module recommandé.",
    ],
    certification_info:
      "Module recommandé OHTA201 (250 000 FCFA). Attention : ce module constitue une base essentielle mais ne compte pas parmi les six (6) modules intermédiaires exigés pour l'éligibilité au certificat international iCertOHTA.",
  }),
  createOhtaCourse({
    id: "10000000-0000-0000-0000-000000000501",
    code: "OHTA501",
    slug: "ohta501-metrologie-substances-dangereuses",
    title: "Métrologie des substances dangereuses",
    subtitle:
      "Techniques d'évaluation de l'exposition aux substances dangereuses en milieu professionnel et utilisation des données d'exposition.",
    description:
      "Ce module aborde les techniques d'évaluation de l'exposition aux substances dangereuses en milieu professionnel et l'utilisation des données d'exposition dans l'évaluation des risques pour la santé.",
    level: "Intermédiaire",
    ohta_track_type: "core_mandatory",
    price_xof: 350000,
    objectives: [
      "Décrire les principes de l'évaluation des risques sanitaires et le rôle de la surveillance atmosphérique",
      "Choisir les équipements de mesure adaptés et élaborer une stratégie d'échantillonnage appropriée",
      "Présenter et interpréter les résultats d'exposition pour l'évaluation des risques sanitaires et la conformité réglementaire",
    ],
    prerequisites: [
      "Connaissances de base en hygiène industrielle (type OHTA201) ou expérience pratique en chimie / métrologie industrielle.",
    ],
    certification_info:
      "Module intermédiaire OBLIGATOIRE (1/4) dans le cadre du parcours d'éligibilité au certificat international iCertOHTA, sous réserve de réussite à l'examen officiel selon les règles OHTA.",
  }),
  createOhtaCourse({
    id: "10000000-0000-0000-0000-000000000503",
    code: "OHTA503",
    slug: "ohta503-metrologie-du-bruit-et-ses-effets-sur-la-sante",
    title: "Mesure du bruit et ses effets sur la santé",
    subtitle:
      "Principes physiques du bruit, évaluation des expositions par sonométrie/dosimétrie et mesures de maîtrise en milieu de travail.",
    description:
      "Ce module couvre les principes physiques du bruit, ainsi que la nature des risques liés au bruit au travail et leurs effets sur la santé et le bien-être. Il aborde aussi la reconnaissance des situations d'exposition au bruit, leur évaluation et les mesures de maîtrise du bruit en milieu de travail.",
    level: "Intermédiaire",
    ohta_track_type: "core_mandatory",
    price_xof: 350000,
    objectives: [
      "Décrire les conséquences sur la santé et le bien-être d'une exposition excessive au bruit",
      "Comprendre la mesure du bruit (y compris la dosimétrie) par rapport aux normes en vigueur",
      "Réaliser des études sur le lieu de travail afin d'évaluer les risques liés au bruit",
      "Conseiller sur la nécessité de mesures de maîtrise et sur les moyens à mettre en œuvre, y compris les EPI",
      "Comprendre et conseiller en matière d'évaluation du bruit dans l'environnement et connaître les normes actuelles",
    ],
    prerequisites: [
      "Notions fondamentales en hygiène du travail et calculs scientifiques de base.",
    ],
    certification_info:
      "Module intermédiaire OBLIGATOIRE (2/4) dans le cadre du parcours d'éligibilité au certificat international iCertOHTA, sous réserve de réussite à l'examen officiel selon les règles OHTA.",
  }),
  createOhtaCourse({
    id: "10000000-0000-0000-0000-000000000505",
    code: "OHTA505",
    slug: "ohta505-controle-des-substances-dangereuses",
    title: "Contrôle des substances dangereuses",
    subtitle:
      "Mécanismes d'exposition, hiérarchie des mesures de maîtrise, ventilation locale par aspiration et programmes EPI.",
    description:
      "Ce module décrit les mécanismes d'exposition aux substances dangereuses en milieu de travail. Il approfondit la connaissance des méthodes et des technologies disponibles pour maîtriser les expositions et réduire les risques pour la santé.",
    level: "Intermédiaire",
    ohta_track_type: "core_mandatory",
    price_xof: 350000,
    objectives: [
      "Choisir des stratégies de maîtrise et optimiser les solutions de maîtrise des contaminants atmosphériques selon la hiérarchie des mesures de maîtrise",
      "Expliquer la notion de « maîtrise adéquate » pour les expositions individuelles et la conception des lieux de travail et procédés",
      "Décrire les éléments d'un système de ventilation locale par aspiration (captage à la source), ses limites et effectuer les mesures de vérification",
      "Approfondir l'utilisation efficace des programmes d'équipements de protection individuelle (EPI)",
      "Reconnaître l'impact des mesures de maîtrise sur les autres risques professionnels et adopter une approche globale",
    ],
    prerequisites: [
      "Connaissances en hygiène industrielle (OHTA201 ou OHTA501 recommandé).",
    ],
    certification_info:
      "Module intermédiaire OBLIGATOIRE (3/4) dans le cadre du parcours d'éligibilité au certificat international iCertOHTA, sous réserve de réussite à l'examen officiel selon les règles OHTA.",
  }),
  createOhtaCourse({
    id: "10000000-0000-0000-0000-000000000507",
    code: "OHTA507",
    slug: "ohta507-effets-des-substances-dangereuses-sur-la-sante",
    title: "Les effets des substances dangereuses sur la santé",
    subtitle:
      "Principes de toxicologie, physiologie, organes cibles, toxicocinétique et interprétation épidémiologique.",
    description:
      "Ce module rappelle les principes de base de la toxicologie, de la physiologie et de l'épidémiologie. Il donne ainsi les rudiments nécessaires pour identifier les substances chimiques dangereuses pour la santé au travail et leurs effets nocifs sur les organes cibles.",
    level: "Intermédiaire",
    ohta_track_type: "core_mandatory",
    price_xof: 350000,
    objectives: [
      "Définir les termes toxicologiques couramment utilisés",
      "Connaître les principales voies de pénétration des substances dangereuses dans l'organisme et les facteurs influençant absorption, distribution, stockage et élimination",
      "Savoir où trouver des informations fiables sur les substances et procédés dangereux",
      "Comprendre les principaux organes cibles touchés par les substances dangereuses au travail et les effets toxiques courants",
      "Interpréter les résultats d'études épidémiologiques",
    ],
    prerequisites: [
      "Connaissances de base en hygiène du travail ou en sciences de la santé / sécurité industrielle.",
    ],
    certification_info:
      "Module intermédiaire OBLIGATOIRE (4/4) dans le cadre du parcours d'éligibilité au certificat international iCertOHTA, sous réserve de réussite à l'examen officiel selon les règles OHTA.",
  }),
  createOhtaCourse({
    id: "10000000-0000-0000-0000-000000000502",
    code: "OHTA502",
    slug: "ohta502-ambiances-thermiques",
    title: "L'environnement thermique",
    subtitle:
      "Ambiances thermiques et effets sur les personnes, indice WBGT, thermorégulation et maîtrise de la contrainte thermique.",
    description:
      "Ce module optionnel couvre les ambiances thermiques et leurs effets sur les personnes, ainsi que l'évaluation et la maîtrise des risques liés à la contrainte thermique (chaleur et froid) en milieu industriel et minier.",
    level: "Intermédiaire",
    ohta_track_type: "intermediate_optional",
    price_xof: 350000,
    objectives: [
      "Identifier les sources de contrainte thermique en milieu de travail",
      "Comprendre la nature de l'astreinte thermique subie par l'organisme",
      "Évaluer l'ambiance thermique par des mesures et d'autres méthodes",
      "Évaluer le risque lié à l'exposition à la contrainte thermique",
      "Proposer des mesures de maîtrise adaptées à l'ambiance thermique",
    ],
    prerequisites: [
      "Connaissances fondamentales en hygiène industrielle ou prévention des expositions.",
    ],
    certification_info:
      "Module intermédiaire AU CHOIX admissible pour le parcours iCertOHTA (2 modules au choix requis en complément des 4 obligatoires).",
  }),
  createOhtaCourse({
    id: "10000000-0000-0000-0000-000000000504",
    code: "OHTA504",
    slug: "ohta504-amiante-et-autres-particules-fibreuses",
    title: "L'amiante",
    subtitle:
      "Amiante et fibres minérales artificielles : repérage, confinement, prélèvement d'air, microscopie et contrôles de restitution.",
    description:
      "Ce module optionnel couvre l'amiante et les autres fibres, dont les fibres minérales artificielles, les mécanismes d'exposition professionnelle à ces fibres, leurs risques pour la santé, ainsi que les moyens d'évaluation et de maîtrise. Il s'adresse aussi bien aux consultants amiante qu'aux spécialistes en hygiène industrielle et environnementale.",
    level: "Intermédiaire",
    ohta_track_type: "intermediate_optional",
    price_xof: 350000,
    objectives: [
      "Réaliser des repérages amiante : prélèvement d'échantillons, identification des types d'amiante par techniques microscopiques et exigences de sécurité",
      "Reconnaître et appliquer les bonnes pratiques pour les zones confinées lors du désamiantage et les unités de décontamination",
      "Comprendre les principes des contrôles de restitution et les techniques d'évaluation après désamiantage",
      "Réaliser des prélèvements d'air pour déterminer les concentrations de fibres selon des procédures reconnues (y compris comptage au microscope)",
      "Conseiller sur la gestion sûre de l'amiante dans les bâtiments conformément aux bonnes pratiques",
    ],
    prerequisites: [
      "Notions de métrologie des polluants atmosphériques (OHTA501 recommandé).",
    ],
    certification_info:
      "Module intermédiaire AU CHOIX admissible pour le parcours iCertOHTA (2 modules au choix requis en complément des 4 obligatoires).",
  }),
  createOhtaCourse({
    id: "10000000-0000-0000-0000-000000000506",
    code: "OHTA506",
    slug: "ohta506-essentiel-de-l-ergonomie",
    title: "L'essentiel de l'ergonomie",
    subtitle:
      "Introduction à l'ergonomie, prévention des TMS, manutention manuelle et conception ergonomique des postes et équipements.",
    description:
      "Ce module est une introduction à l'ergonomie (troubles musculosquelettiques, manutention manuelle, etc.). Il présente les principes de la conception ergonomique du travail, des équipements et des lieux de travail, en tenant compte des aspects sociaux et juridiques.",
    level: "Intermédiaire",
    ohta_track_type: "intermediate_optional",
    price_xof: 350000,
    objectives: [
      "Optimiser l'efficience et l'efficacité des activités en milieu de travail grâce à des solutions ergonomiques",
      "Comprendre les évaluations des risques ergonomiques et les mesures de maîtrise appropriées",
      "Comprendre les causes des troubles musculosquelettiques des membres supérieurs et les moyens de les réduire",
      "Comprendre l'influence de l'aménagement des postes de travail et de la conception des équipements",
      "Prendre en compte les aspects environnementaux d'une bonne conception ergonomique",
    ],
    prerequisites: [
      "Aucun prérequis technique strict ; expérience en hygiène industrielle ou environnementale souhaitée.",
    ],
    certification_info:
      "Module intermédiaire AU CHOIX admissible pour le parcours iCertOHTA (2 modules au choix requis en complément des 4 obligatoires).",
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
    slug: "qualite-et-confort-de-l-environnement-interieur-kaya-2026",
    title: "Qualité et confort de l'environnement intérieur",
    description:
      "Conférence présentée dans le cadre des 72 Heures de la Prévention des Risques Professionnels – 16e Édition (Kaya, 25–27 novembre 2026) sur le thème « Qualité de vie et conditions de travail : quelles opportunités pour les entreprises ? ».",
    topic: "72h Prévention des Risques Professionnels (16e Édition)",
    speaker_name: "Dionibé SOMÉ, PhDc, CIH, CSP, CPH, EDA",
    speaker_title:
      "Instructeur principal Programme iCertOHTA – Zone Afrique francophone | Ambassadeur plénipotentiaire d'AIHA",
    cover_image_url: "/images/dionibe-some.png",
    scheduled_at: "2026-11-25T09:00:00.000Z",
    timezone: "Africa/Ouagadougou",
    duration_minutes: 90,
    max_capacity: 150,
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
    slug: "evaluation-environnements-de-travail-nouvelles-technologies-2026",
    title:
      "Évaluation des environnements de travail : Nouvelles technologies de mesure des expositions professionnelles",
    description:
      "Communication présentée à l'occasion de la 1ère Rencontre Internationale en Santé et Sécurité au Travail / 12e Congrès National de Médecine du Travail (STMT / OIT).",
    topic: "Congrès International — Métrologie des Expositions",
    speaker_name: "Dionibé SOMÉ, PhDc, CIH, CSP, CPH, EDA",
    speaker_title:
      "Consultant et formateur principal EHS LYNX | Spécialiste en analyse de données d'expositions professionnelles (AIHA EDA)",
    cover_image_url: "/images/dionibe-some.png",
    scheduled_at: "2026-10-29T10:00:00.000Z",
    timezone: "Africa/Ouagadougou",
    duration_minutes: 90,
    max_capacity: 150,
    seats_taken: 0,
    is_free: true,
    price_xof: 0,
    status: "published",
    zoom_meeting_url: "https://zoom.us/j/ehslynx-webinaire-2",
    zoom_meeting_passcode: "LYNX2026",
    created_at: NOW,
  },
  {
    id: "20000000-0000-0000-0000-000000000003",
    slug: "atelier-pratique-contraintes-thermiques-wbgt-afrique-ouest",
    title:
      "Atelier spécialisé : Évaluation de la contrainte thermique (WBGT) et plan de prévention fortes chaleurs",
    description:
      "Session interactive approfondie sur le mesurage des ambiances thermiques chaudes, l'acclimatation des travailleurs et l'organisation sécurisée des chantiers exposés.",
    topic: "Ambiances Physiques & Hygiène Industrielle",
    speaker_name: "Dionibé SOMÉ, PhDc, CIH, CSP, CPH, EDA",
    speaker_title: "Manager Général & Formateur Principal EHS LYNX AFRIK",
    cover_image_url: "/images/dionibe-some.png",
    scheduled_at: undefined,
    timezone: "Africa/Ouagadougou",
    duration_minutes: 120,
    max_capacity: 50,
    seats_taken: 0,
    is_free: false,
    price_xof: 25000,
    status: "published",
    zoom_meeting_url: "https://zoom.us/j/ehslynx-webinaire-3",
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
      "LYNX ACADEMY : EHS LYNX AFRIK déploie sa plateforme numérique dédiée à l'hygiène industrielle et à l'hygiène environnementale",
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
    instructor_applications: [],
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
