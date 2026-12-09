export type UserRole = "learner" | "instructor" | "admin";

export type CourseLevel = "Fondamental" | "Intermédiaire" | "Avancé";
export type CourseModality = "Présentiel" | "Distanciel" | "Hybride";
export type CourseStatus = "draft" | "published" | "archived";
export type OhtaTrackType =
  | "none"
  | "foundation"
  | "core_mandatory"
  | "intermediate_optional";

export type SessionStatus =
  | "scheduled"
  | "open"
  | "full"
  | "closed"
  | "completed"
  | "cancelled";

export type OrderStatus =
  | "pending"
  | "paid"
  | "failed"
  | "cancelled"
  | "refunded";

export type PaymentStatus =
  | "pending"
  | "processing"
  | "succeeded"
  | "failed"
  | "cancelled"
  | "expired"
  | "refunded";

export type EnrollmentStatus =
  | "pending_payment"
  | "active"
  | "completed"
  | "cancelled";

export type OhtaExamStatus =
  | "not_registered"
  | "registered"
  | "passed"
  | "failed";

export type ResourceAccessLevel =
  | "public"
  | "authenticated"
  | "enrolled_course"
  | "paid_resource"
  | "admin_or_instructor";

export type CertificateKind =
  | "lynx_attestation"
  | "ohta_module_certificate"
  | "icertohta_diploma";

export interface Profile {
  id: string;
  email: string;
  password_hash: string;
  first_name: string;
  last_name: string;
  phone?: string;
  organization?: string;
  job_title?: string;
  country: string;
  role: UserRole;
  email_verified: boolean;
  consent_privacy_policy: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Instructor {
  id: string;
  profile_id?: string;
  full_name: string;
  title: string;
  qualifications: string;
  short_bio: string;
  full_bio: string;
  expertise_areas: string[];
  photo_url?: string;
  linkedin_url?: string;
  email?: string;
  is_active: boolean;
  updated_at: string;
}

export interface CourseFaqItem {
  question: string;
  answer: string;
}

export interface EvaluationModalities {
  evaluation_type: string;
  participation_conditions: string;
  passing_criteria: string;
  certificate_nature: string;
  certificate_procedure: string;
}

export interface Course {
  id: string;
  code: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category_name: string;
  level: CourseLevel;
  language: string;
  modality: CourseModality;
  duration_label?: string;
  price_xof: number;
  currency: "XOF";
  is_free: boolean;
  is_ohta_module: boolean;
  ohta_track_type: OhtaTrackType;
  instructor_id: string;
  cover_image_url: string;
  target_audience: string[];
  prerequisites: string[];
  learning_objectives: string[];
  evaluation_modalities: EvaluationModalities;
  certification_info: string;
  financing_info?: string;
  faq: CourseFaqItem[];
  is_featured: boolean;
  status: CourseStatus;
  seo_title: string;
  seo_description: string;
  created_at: string;
  updated_at: string;
}

export interface CourseSession {
  id: string;
  course_id: string;
  instructor_id: string;
  label: string;
  start_date?: string;
  end_date?: string;
  timezone: string;
  registration_deadline?: string;
  modality: CourseModality;
  location_or_link?: string;
  max_seats?: number;
  seats_taken: number;
  status: SessionStatus;
  practical_info?: string;
  created_at: string;
}

export interface LessonResource {
  title: string;
  type: "PDF" | "Guide" | "Lien";
  url: string;
}

export interface Lesson {
  id: string;
  chapter_id: string;
  course_id: string;
  title: string;
  summary: string;
  content_markdown: string;
  video_url?: string;
  resources: LessonResource[];
  exercise_instructions?: string;
  duration_minutes: number;
  position: number;
  is_preview: boolean;
  is_published: boolean;
}

export interface Chapter {
  id: string;
  course_id: string;
  title: string;
  description: string;
  objectives: string[];
  estimated_duration: string;
  position: number;
  is_published: boolean;
  lessons: Lesson[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correct_index: number;
  explanation: string;
}

export interface Quiz {
  id: string;
  course_id: string;
  title: string;
  description: string;
  passing_score_percent: number;
  max_attempts: number;
  questions: QuizQuestion[];
  is_published: boolean;
}

export interface QuizAttempt {
  id: string;
  quiz_id: string;
  user_id: string;
  course_id: string;
  score_percent: number;
  passed: boolean;
  answers: Record<string, number>;
  created_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  item_type: "course" | "webinar";
  item_id: string;
  item_code: string;
  item_title: string;
  unit_price_xof: number;
  quantity: 1;
  total_price_xof: number;
}

export interface Order {
  id: string;
  reference: string;
  user_id: string;
  item_type: "course" | "webinar";
  course_id?: string;
  session_id?: string;
  webinar_id?: string;
  amount_xof: number;
  currency: "XOF";
  status: OrderStatus;
  customer_phone?: string;
  items: OrderItem[];
  created_at: string;
  updated_at: string;
}

export interface Payment {
  id: string;
  order_id: string;
  user_id: string;
  provider: "orange_money_bf";
  provider_mode: "sandbox" | "production";
  transaction_ref: string;
  provider_tx_id?: string;
  amount_xof: number;
  currency: "XOF";
  payer_phone?: string;
  status: PaymentStatus;
  instructions_or_url: string;
  receipt_number?: string;
  confirmed_at?: string;
  reconciled_by?: string;
  reconciled_at?: string;
  created_at: string;
  updated_at: string;
}

export interface PaymentEvent {
  id: string;
  payment_id: string;
  idempotency_key: string;
  event_type: string;
  previous_status?: PaymentStatus;
  new_status: PaymentStatus;
  raw_payload: Record<string, unknown>;
  signature_valid: boolean;
  created_at: string;
}

export interface Enrollment {
  id: string;
  user_id: string;
  course_id: string;
  session_id?: string;
  order_id?: string;
  status: EnrollmentStatus;
  progress_percent: number;
  completed_lesson_ids: string[];
  ohta_exam_status: OhtaExamStatus;
  ohta_official_cert_ref?: string;
  manual_justification?: string;
  enrolled_at: string;
  activated_at?: string;
  completed_at?: string;
}

export interface CertificateRecord {
  id: string;
  user_id: string;
  course_id?: string;
  kind: CertificateKind;
  reference_number: string;
  title: string;
  issuing_authority: string;
  issued_at: string;
  file_url?: string;
  verified_by_admin?: string;
  notes?: string;
}

export interface Webinar {
  id: string;
  slug: string;
  title: string;
  description: string;
  topic: string;
  speaker_name: string;
  speaker_title: string;
  cover_image_url: string;
  scheduled_at?: string;
  timezone: string;
  duration_minutes: number;
  max_capacity?: number;
  seats_taken: number;
  is_free: boolean;
  price_xof: number;
  status: "draft" | "published" | "completed" | "cancelled";
  zoom_meeting_url: string;
  zoom_meeting_passcode?: string;
  replay_url?: string;
  presentation_file_url?: string;
  created_at: string;
}

export interface WebinarRegistration {
  id: string;
  webinar_id: string;
  user_id: string;
  order_id?: string;
  status: "pending_payment" | "confirmed" | "cancelled";
  attended: boolean;
  registered_at: string;
}

export interface LibraryResource {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  resource_type:
    | "Document PDF"
    | "Guide technique"
    | "Manuel"
    | "Support pédagogique"
    | "Vidéo"
    | "Publication"
    | "Lien externe";
  author_or_organization: string;
  published_date?: string;
  keywords: string[];
  language: string;
  thumbnail_url?: string;
  file_or_link_url: string;
  access_level: ResourceAccessLevel;
  required_course_id?: string;
  price_xof?: number;
  usage_rights: string;
  download_count: number;
  created_at: string;
}

export interface NewsPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  cover_image_url?: string;
  is_published: boolean;
  published_at: string;
}

export interface SiteSettings {
  id: "global";
  motto: string;
  hero_title: string;
  hero_subtitle: string;
  hero_primary_cta: string;
  hero_secondary_cta: string;
  institution_presentation: string;
  contact_address: string;
  contact_email: string;
  contact_phone_bf: string;
  contact_phone_int: string;
  cancellation_policy: string;
  social_links: {
    facebook: string;
    linkedin: string;
    twitter: string;
    youtube: string;
  };
  updated_at: string;
}

export type InstructorApplicationStatus =
  | "pending"
  | "shortlisted"
  | "approved"
  | "rejected";

export interface InstructorApplication {
  id: string;
  reference: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  country: string;
  city?: string;
  linkedin_url?: string;
  cv_or_portfolio_url?: string;
  highest_degree: string;
  certifications?: string;
  years_experience: number;
  expertise_domains: string[];
  target_programs: string[];
  teaching_experience: string;
  motivation: string;
  status: InstructorApplicationStatus;
  admin_notes?: string;
  reviewed_at?: string;
  created_at: string;
}

export interface NotificationItem {
  id: string;
  user_id: string;
  event_type: string;
  title: string;
  message: string;
  channel: "in_app_and_email";
  is_read: boolean;
  created_at: string;
}

export interface AuditLog {
  id: string;
  actor_id?: string;
  actor_email?: string;
  actor_role?: string;
  action: string;
  entity_type: string;
  entity_id?: string;
  details: Record<string, unknown>;
  created_at: string;
}

export interface DatabaseSchema {
  profiles: Profile[];
  instructors: Instructor[];
  instructor_applications: InstructorApplication[];
  courses: Course[];
  course_sessions: CourseSession[];
  chapters: Chapter[];
  quizzes: Quiz[];
  quiz_attempts: QuizAttempt[];
  orders: Order[];
  payments: Payment[];
  payment_events: PaymentEvent[];
  enrollments: Enrollment[];
  certificates: CertificateRecord[];
  webinars: Webinar[];
  webinar_registrations: WebinarRegistration[];
  library_resources: LibraryResource[];
  news_posts: NewsPost[];
  site_settings: SiteSettings;
  notifications: NotificationItem[];
  audit_logs: AuditLog[];
}
