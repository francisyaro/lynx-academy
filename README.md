# LYNX ACADEMY — Plateforme LMS & Portail EdTech d'EHS LYNX AFRIK

Plateforme numérique professionnelle de formation et d'information en **hygiène industrielle**, **hygiène du travail (filière OHTA)**, **santé et sécurité au travail (SST)** et **environnement**, appartenant à **EHS LYNX AFRIK** (Ouagadougou, Burkina Faso & Afrique francophone).

---

## 1. Fonctionnalités Clés Implémentées

1. **Portail Public & Landing Page Administrable** :
   - Hero éditable, formations à la une, présentation du parcours OHTA & ICertOHTA, prochains webinaires, bibliothèque numérique, présentation institutionnelle EHS LYNX AFRIK, actualités et contact.
2. **Catalogue Initial Persistant des 8 Modules OHTA (150 000 FCFA / XOF)** :
   - `OHTA201` — Principes de base en hygiène du travail (*Fondamental — hors quota des 6 modules intermédiaires ICertOHTA*)
   - `OHTA501` — Métrologie des substances dangereuses (*Intermédiaire obligatoire 1/4*)
   - `OHTA503` — Métrologie du Bruit et ses effets sur la santé (*Intermédiaire obligatoire 2/4*)
   - `OHTA505` — Contrôle des substances dangereuses (*Intermédiaire obligatoire 3/4*)
   - `OHTA507` — Effets des substances dangereuses sur la santé (*Intermédiaire obligatoire 4/4*)
   - `OHTA502` — Ambiances thermiques (*Intermédiaire optionnel admissible*)
   - `OHTA504` — L'amiante et autres particules fibreuses (*Intermédiaire optionnel admissible*)
   - `OHTA506` — L'essentiel de l'ergonomie (*Intermédiaire optionnel admissible*)
3. **Inscription Sans Friction & Continuité du Parcours (`returnTo`)** :
   - Création de compte rapide pour les visiteurs, reprise automatique de la formation choisie, inscription immédiate aux formations et webinaires gratuits.
4. **Paiement Mobile Money (Orange Money Burkina Faso) & Sécurité Financière** :
   - Architecture abstraite `PaymentProvider` (`src/lib/payments/provider.ts`).
   - Mode **Sandbox / Simulation de test** clairement identifié en développement local et prêt pour les clés de production Orange Money Burkina Faso.
   - Vérification cryptographique HMAC des notifications Webhook, rejet des notifications frauduleuses, idempotence stricte, montants entiers XOF immuables par commande.
5. **Espace Apprenant, Lecteur Pédagogique LMS & Suivi ICertOHTA** :
   - Tableau de bord, lecteur de chapitres et leçons protégé côté serveur, persistance de la progression, quiz internes auto-corrigés, calculateur d'éligibilité ICertOHTA, historique des paiements et reçus.
6. **Espace Formateur & Back-Office Administrateur Complet** :
   - Espace formateur cloisonné aux modules attribués.
   - Back-office administrateur permettant de créer/modifier des formations, programmer des sessions, configurer le formateur référent, enregistrer les résultats et certificats officiels OHTA vérifiés, publier des webinaires et des ressources documentaires, modifier les textes du site (mini-CMS) et exporter les données en CSV.

---

## 2. Structure du Répertoire

```text
lynxacademy/
├── .github/workflows/ci.yml             # Pipeline CI/CD (Typecheck, 21 Tests, Build)
├── public/images/                       # Logos officiels LYNX ACADEMY, EHS LYNX AFRIK, OHTA
├── supabase/
│   ├── migrations/
│   │   ├── 0001_initial_schema.sql      # Schéma PostgreSQL normalisé (21 tables)
│   │   └── 0002_rls_policies.sql        # Politiques Row Level Security (RLS)
│   └── seed.sql                         # Données initiales persistantes des 8 modules OHTA
├── src/
│   ├── app/                             # Routes App Router Next.js (Publiques, Auth, LMS, Formateur, Admin, API)
│   ├── components/                      # Composants UI, Layout, Catalogue, LMS, Back-office
│   ├── lib/
│   │   ├── auth/session.ts              # Authentification par cookies HTTP-only signés & RBAC
│   │   ├── db/                          # Persistance hybride (Supabase PostgreSQL / Store JSON local)
│   │   ├── payments/provider.ts         # Interface PaymentProvider & Adaptateur Orange Money BF
│   │   ├── services/platform.ts         # Règles métier, inscriptions, LMS, OHTA, bibliothèque, audit
│   │   └── utils/format.ts              # Formatage XOF, dates et calcul d'éligibilité ICertOHTA
│   └── types/database.ts                # Typage strict TypeScript
├── tests/acceptance.test.ts             # Suite automatisée des 21 Tests d'Acceptation Obligatoires
├── .env.example                         # Modèle documenté des variables d'environnement
└── package.json
```

---

## 3. Procédure d'Installation et d'Exécution Locale

### Prérequis
- **Node.js** `>= 20.x` (testé avec Node v22 / v24)
- **npm** `>= 10.x`

### Étapes
1. Installer les dépendances :
   ```bash
   npm install
   ```
2. (Optionnel) Copier `.env.example` en `.env.local` :
   ```bash
   cp .env.example .env.local
   ```
   *Note : Même sans configurer de clés externes dans `.env.local`, l'application démarre immédiatement en local grâce à sa base de données locale persistante (`.data/lynx-db.json`) pré-initialisée avec les 8 formations OHTA.*
3. Lancer le serveur de développement :
   ```bash
   npm run dev
   ```
   Ouvrir [http://localhost:3000](http://localhost:3000).
4. Exécuter les 21 tests d'acceptation automatisés :
   ```bash
   npm test
   ```

### Comptes pré-configurés pour tester en local
Sur la page `/connexion`, trois boutons permettent de pré-remplir en un clic :
- **Apprenant** : `apprenant@ehslynx.com` / `ApprenantLynx@2026`
- **Formateur** : `formateur@ehslynx.com` / `FormateurLynx@2026`
- **Administrateur** : `admin@ehslynx.com` / `AdminLynx@2026`

---

## 4. Procédure de Déploiement (GitHub + Vercel + Supabase)

1. **Dépôt GitHub (`lynx-academy`)** :
   - Pousser le code sur la branche `main` du dépôt GitHub privé `lynx-academy`.
2. **Projet Supabase** :
   - Créer un projet sur [Supabase](https://supabase.com).
   - Dans l'éditeur SQL Supabase, exécuter successivement :
     1. `supabase/migrations/0001_initial_schema.sql`
     2. `supabase/migrations/0002_rls_policies.sql`
     3. `supabase/seed.sql`
3. **Connexion à Vercel (`https://vercel.com/ehs-lynx-afrik`)** :
   - Importer le dépôt GitHub `lynx-academy` dans le compte Vercel `ehs-lynx-afrik`.
   - Configurer les variables d'environnement listées dans `.env.example` (`NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `SESSION_SECRET`, `PAYMENT_PROVIDER_MODE`, etc.).
   - Associer le domaine personnalisé : `academy.ehslynxafrik.com`.

---

## 5. Liste des Intégrations Nécessitant des Identifiants Officiels en Production

| Service | Variables d'environnement requises | État actuel |
| :--- | :--- | :--- |
| **Supabase (PostgreSQL & Auth)** | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` | Migrations SQL prêtes ; fallback local automatique actif |
| **Orange Money Burkina Faso** | `PAYMENT_PROVIDER_MODE="production"`, `ORANGE_MONEY_API_BASE_URL`, `ORANGE_MONEY_MERCHANT_KEY`, `ORANGE_MONEY_CLIENT_ID`, `ORANGE_MONEY_CLIENT_SECRET`, `ORANGE_MONEY_WEBHOOK_SECRET` | Adaptateur prêt + Mode Sandbox de test actif par défaut |
| **E-mails Transactionnels (Resend/SMTP)** | `EMAIL_PROVIDER`, `RESEND_API_KEY`, `EMAIL_FROM` | Notifications centralisées in-app actives + connecteur e-mail prêt |

---

## 6. Vérifications Indispensables Avant la Mise en Production Commerciale

- [ ] Vérifier que `SESSION_SECRET` et `ORANGE_MONEY_WEBHOOK_SECRET` contiennent des clés aléatoires robustes (min. 32 caractères).
- [ ] Renseigner dans le back-office (`/admin` > onglet **Formateurs**) l'identité nominative réelle, la photographie et les qualifications exactes du formateur référent.
- [ ] Programmer dans le back-office (`/admin` > onglet **Sessions**) les dates officielles des prochaines sessions de formation.
- [ ] Passer `PAYMENT_PROVIDER_MODE` de `sandbox` à `production` après réception des accès marchands officiels Orange Money Burkina Faso.
- [ ] Faire valider les mentions légales, conditions générales de vente et formalités de protection des données personnelles (Loi n° 037-2026/ALP au Burkina Faso).
