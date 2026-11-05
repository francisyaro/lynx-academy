-- ============================================================================
-- LYNX ACADEMY (EHS LYNX AFRIK) — MIGRATION 0001 : SCHÉMA INITIAL NORMALISÉ
-- ============================================================================
-- Conçu pour PostgreSQL / Supabase
-- Montants financiers stockés en entiers (XOF / FCFA) sans erreur d'arrondi.
-- Conformité : Loi n° 037-2026/ALP (Burkina Faso) sur la protection des données.
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ----------------------------------------------------------------------------
-- 1. UTILISATEURS, PROFILS & PERMISSIONS
-- ----------------------------------------------------------------------------
CREATE TYPE user_role AS ENUM ('learner', 'instructor', 'admin');

CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  auth_user_id UUID UNIQUE, -- Référence vers auth.users de Supabase
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT,       -- Utilisé en mode autonome / hybride
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  phone TEXT,
  organization TEXT,
  job_title TEXT,
  country TEXT DEFAULT 'Burkina Faso',
  role user_role NOT NULL DEFAULT 'learner',
  email_verified BOOLEAN NOT NULL DEFAULT FALSE,
  consent_privacy_policy BOOLEAN NOT NULL DEFAULT TRUE,
  consent_accepted_at TIMESTAMPTZ DEFAULT NOW(),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_profiles_email ON profiles(email);
CREATE INDEX idx_profiles_role ON profiles(role);

-- ----------------------------------------------------------------------------
-- 2. FORMATEURS
-- ----------------------------------------------------------------------------
CREATE TABLE instructors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  full_name TEXT NOT NULL,
  title TEXT NOT NULL,
  qualifications TEXT NOT NULL,
  short_bio TEXT NOT NULL,
  full_bio TEXT NOT NULL,
  expertise_areas TEXT[] NOT NULL DEFAULT '{}',
  photo_url TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 3. CATALOGUE PÉDAGOGIQUE (CATÉGORIES, FORMATIONS, SESSIONS, PROGRAMME)
-- ----------------------------------------------------------------------------
CREATE TYPE course_level AS ENUM ('Fondamental', 'Intermédiaire', 'Avancé');
CREATE TYPE course_modality AS ENUM ('Présentiel', 'Distanciel', 'Hybride');
CREATE TYPE course_status AS ENUM ('draft', 'published', 'archived');
CREATE TYPE ohta_category AS ENUM ('none', 'foundation', 'core_mandatory', 'intermediate_optional');

CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE courses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code TEXT UNIQUE NOT NULL, -- ex: OHTA201, OHTA501
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  description TEXT NOT NULL,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  category_name TEXT NOT NULL,
  level course_level NOT NULL DEFAULT 'Intermédiaire',
  language TEXT NOT NULL DEFAULT 'Français',
  modality course_modality NOT NULL DEFAULT 'Hybride',
  duration_label TEXT, -- Renseigné par l'admin (ex: "5 jours (40h)")
  price_xof INTEGER NOT NULL DEFAULT 150000 CHECK (price_xof >= 0),
  currency TEXT NOT NULL DEFAULT 'XOF',
  is_free BOOLEAN NOT NULL DEFAULT FALSE,
  is_ohta_module BOOLEAN NOT NULL DEFAULT FALSE,
  ohta_track_type ohta_category NOT NULL DEFAULT 'none',
  instructor_id UUID REFERENCES instructors(id) ON DELETE SET NULL,
  cover_image_url TEXT,
  target_audience TEXT[] NOT NULL DEFAULT '{}',
  prerequisites TEXT[] NOT NULL DEFAULT '{}',
  learning_objectives TEXT[] NOT NULL DEFAULT '{}',
  evaluation_modalities JSONB NOT NULL DEFAULT '{}'::jsonb,
  certification_info TEXT NOT NULL,
  financing_info TEXT,
  faq JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_featured BOOLEAN NOT NULL DEFAULT TRUE,
  status course_status NOT NULL DEFAULT 'published',
  seo_title TEXT,
  seo_description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_courses_slug ON courses(slug);
CREATE INDEX idx_courses_code ON courses(code);
CREATE INDEX idx_courses_status ON courses(status);

CREATE TYPE session_status AS ENUM ('scheduled', 'open', 'full', 'closed', 'completed', 'cancelled');

CREATE TABLE course_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  instructor_id UUID REFERENCES instructors(id) ON DELETE SET NULL,
  label TEXT NOT NULL,
  start_date TIMESTAMPTZ,
  end_date TIMESTAMPTZ,
  timezone TEXT NOT NULL DEFAULT 'Africa/Ouagadougou',
  registration_deadline TIMESTAMPTZ,
  modality course_modality NOT NULL DEFAULT 'Hybride',
  location_or_link TEXT,
  max_seats INTEGER CHECK (max_seats IS NULL OR max_seats > 0),
  seats_taken INTEGER NOT NULL DEFAULT 0 CHECK (seats_taken >= 0),
  status session_status NOT NULL DEFAULT 'open',
  practical_info TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_course_sessions_course ON course_sessions(course_id);

CREATE TABLE chapters (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  objectives TEXT[] NOT NULL DEFAULT '{}',
  estimated_duration TEXT,
  position INTEGER NOT NULL DEFAULT 1,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_chapters_course ON chapters(course_id, position);

CREATE TABLE lessons (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  chapter_id UUID NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  summary TEXT,
  content_markdown TEXT NOT NULL,
  video_url TEXT,
  resources JSONB NOT NULL DEFAULT '[]'::jsonb,
  exercise_instructions TEXT,
  duration_minutes INTEGER DEFAULT 30,
  position INTEGER NOT NULL DEFAULT 1,
  is_preview BOOLEAN NOT NULL DEFAULT FALSE,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_lessons_chapter ON lessons(chapter_id, position);

-- ----------------------------------------------------------------------------
-- 4. COMMANDES & PAIEMENTS (ORANGE MONEY & MULTI-PROVIDERS)
-- ----------------------------------------------------------------------------
CREATE TYPE order_status AS ENUM ('pending', 'paid', 'failed', 'cancelled', 'refunded');
CREATE TYPE payment_status AS ENUM ('pending', 'processing', 'succeeded', 'failed', 'cancelled', 'expired', 'refunded');

CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reference TEXT UNIQUE NOT NULL,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE RESTRICT,
  item_type TEXT NOT NULL CHECK (item_type IN ('course', 'webinar')),
  course_id UUID REFERENCES courses(id) ON DELETE SET NULL,
  session_id UUID REFERENCES course_sessions(id) ON DELETE SET NULL,
  webinar_id UUID,
  amount_xof INTEGER NOT NULL CHECK (amount_xof >= 0),
  currency TEXT NOT NULL DEFAULT 'XOF',
  status order_status NOT NULL DEFAULT 'pending',
  customer_phone TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_orders_user ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);

CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  item_type TEXT NOT NULL CHECK (item_type IN ('course', 'webinar')),
  item_id UUID NOT NULL,
  item_code TEXT NOT NULL,
  item_title TEXT NOT NULL,
  unit_price_xof INTEGER NOT NULL CHECK (unit_price_xof >= 0),
  quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity = 1),
  total_price_xof INTEGER NOT NULL CHECK (total_price_xof >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE payments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE RESTRICT,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE RESTRICT,
  provider TEXT NOT NULL DEFAULT 'orange_money_bf',
  provider_mode TEXT NOT NULL DEFAULT 'sandbox' CHECK (provider_mode IN ('sandbox', 'production')),
  transaction_ref TEXT UNIQUE NOT NULL,
  provider_tx_id TEXT UNIQUE,
  amount_xof INTEGER NOT NULL CHECK (amount_xof >= 0),
  currency TEXT NOT NULL DEFAULT 'XOF',
  payer_phone TEXT,
  status payment_status NOT NULL DEFAULT 'pending',
  instructions_or_url TEXT,
  receipt_number TEXT UNIQUE,
  confirmed_at TIMESTAMPTZ,
  reconciled_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
  reconciled_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_payments_order ON payments(order_id);
CREATE INDEX idx_payments_status ON payments(status);

CREATE TABLE payment_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  payment_id UUID NOT NULL REFERENCES payments(id) ON DELETE CASCADE,
  idempotency_key TEXT UNIQUE NOT NULL,
  event_type TEXT NOT NULL,
  previous_status payment_status,
  new_status payment_status NOT NULL,
  raw_payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  signature_valid BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 5. INSCRIPTIONS, PROGRESSION LMS, QUIZ & CERTIFICATIONS
-- ----------------------------------------------------------------------------
CREATE TYPE enrollment_status AS ENUM ('pending_payment', 'active', 'completed', 'cancelled');
CREATE TYPE ohta_exam_status AS ENUM ('not_registered', 'registered', 'passed', 'failed');

CREATE TABLE enrollments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE RESTRICT,
  session_id UUID REFERENCES course_sessions(id) ON DELETE SET NULL,
  order_id UUID REFERENCES orders(id) ON DELETE SET NULL,
  status enrollment_status NOT NULL DEFAULT 'pending_payment',
  progress_percent INTEGER NOT NULL DEFAULT 0 CHECK (progress_percent BETWEEN 0 AND 100),
  completed_lesson_ids UUID[] NOT NULL DEFAULT '{}',
  ohta_exam_status ohta_exam_status NOT NULL DEFAULT 'not_registered',
  ohta_official_Cert_ref TEXT,
  manual_justification TEXT,
  enrolled_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  activated_at TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  UNIQUE(user_id, course_id)
);

CREATE INDEX idx_enrollments_user ON enrollments(user_id);
CREATE INDEX idx_enrollments_course ON enrollments(course_id);

CREATE TABLE quizzes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  passing_score_percent INTEGER NOT NULL DEFAULT 70 CHECK (passing_score_percent BETWEEN 0 AND 100),
  max_attempts INTEGER NOT NULL DEFAULT 3 CHECK (max_attempts > 0),
  questions JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE quiz_attempts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  quiz_id UUID NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  score_percent INTEGER NOT NULL CHECK (score_percent BETWEEN 0 AND 100),
  passed BOOLEAN NOT NULL DEFAULT FALSE,
  answers JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TYPE certificate_kind AS ENUM ('lynx_attestation', 'ohta_module_certificate', 'icertohta_diploma');

CREATE TABLE certificates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  course_id UUID REFERENCES courses(id) ON DELETE SET NULL,
  kind certificate_kind NOT NULL,
  reference_number TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  issuing_authority TEXT NOT NULL,
  issued_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  file_url TEXT,
  verified_by_admin UUID REFERENCES profiles(id) ON DELETE SET NULL,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 6. WEBINAIRES
-- ----------------------------------------------------------------------------
CREATE TABLE webinars (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  topic TEXT NOT NULL,
  speaker_name TEXT NOT NULL,
  speaker_title TEXT NOT NULL,
  cover_image_url TEXT,
  scheduled_at TIMESTAMPTZ NOT NULL,
  timezone TEXT NOT NULL DEFAULT 'Africa/Ouagadougou',
  duration_minutes INTEGER NOT NULL DEFAULT 90,
  max_capacity INTEGER,
  seats_taken INTEGER NOT NULL DEFAULT 0,
  is_free BOOLEAN NOT NULL DEFAULT TRUE,
  price_xof INTEGER NOT NULL DEFAULT 0 CHECK (price_xof >= 0),
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'completed', 'cancelled')),
  zoom_meeting_url TEXT NOT NULL,
  zoom_meeting_passcode TEXT,
  replay_url TEXT,
  presentation_file_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE webinar_registrations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  webinar_id UUID NOT NULL REFERENCES webinars(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  order_id UUID REFERENCES orders(id) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'confirmed' CHECK (status IN ('pending_payment', 'confirmed', 'cancelled')),
  attended BOOLEAN NOT NULL DEFAULT FALSE,
  registered_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(webinar_id, user_id)
);

-- ----------------------------------------------------------------------------
-- 7. BIBLIOTHÈQUE NUMÉRIQUE (5 NIVEAUX D'ACCÈS)
-- ----------------------------------------------------------------------------
CREATE TYPE resource_access_level AS ENUM (
  'public',
  'authenticated',
  'enrolled_course',
  'paid_resource',
  'admin_or_instructor'
);

CREATE TABLE library_resources (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  resource_type TEXT NOT NULL, -- PDF, Guide technique, Manuel, Support, Vidéo, Lien
  author_or_organization TEXT NOT NULL,
  published_date TEXT,
  keywords TEXT[] NOT NULL DEFAULT '{}',
  language TEXT NOT NULL DEFAULT 'Français',
  thumbnail_url TEXT,
  file_or_link_url TEXT NOT NULL,
  access_level resource_access_level NOT NULL DEFAULT 'public',
  required_course_id UUID REFERENCES courses(id) ON DELETE SET NULL,
  usage_rights TEXT,
  download_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 8. ACTUALITÉS, CMS PUBLIC, NOTIFICATIONS & JOURNAL D'AUDIT
-- ----------------------------------------------------------------------------
CREATE TABLE news_posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Hygiène Industrielle',
  cover_image_url TEXT,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  published_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE site_settings (
  id TEXT PRIMARY KEY DEFAULT 'global',
  hero_title TEXT NOT NULL,
  hero_subtitle TEXT NOT NULL,
  hero_primary_cta TEXT NOT NULL,
  hero_secondary_cta TEXT NOT NULL,
  institution_presentation TEXT NOT NULL,
  contact_address TEXT NOT NULL,
  contact_email TEXT NOT NULL,
  contact_phone_bf TEXT NOT NULL,
  contact_phone_int TEXT NOT NULL,
  social_links JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  channel TEXT NOT NULL DEFAULT 'in_app_and_email',
  is_read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  actor_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  actor_email TEXT,
  actor_role TEXT,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT,
  details JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
