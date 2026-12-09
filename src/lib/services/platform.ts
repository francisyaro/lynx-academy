import crypto from "crypto";
import { getDb, saveDb } from "@/lib/db/store";
import {
  getPaymentProvider,
  type WebhookNotificationPayload,
} from "@/lib/payments/provider";
import { computeICertOhtaEligibility, slugify } from "@/lib/utils/format";
import type {
  AuditLog,
  CertificateRecord,
  Chapter,
  Course,
  CourseLevel,
  CourseModality,
  CourseSession,
  CourseStatus,
  Enrollment,
  Instructor,
  InstructorApplication,
  InstructorApplicationStatus,
  LibraryResource,
  NewsPost,
  NotificationItem,
  OhtaExamStatus,
  OhtaTrackType,
  Order,
  Payment,
  Profile,
  Quiz,
  QuizAttempt,
  ResourceAccessLevel,
  SiteSettings,
  Webinar,
  WebinarRegistration,
} from "@/types/database";

// ============================================================================
// JOURNALISATION D'AUDIT & NOTIFICATIONS CENTRALISÉES
// ============================================================================

export function recordAuditLog(params: {
  actor?: Pick<Profile, "id" | "email" | "role">;
  action: string;
  entityType: string;
  entityId?: string;
  details?: Record<string, unknown>;
}): AuditLog {
  const db = getDb();
  const entry: AuditLog = {
    id: crypto.randomUUID(),
    actor_id: params.actor?.id,
    actor_email: params.actor?.email,
    actor_role: params.actor?.role,
    action: params.action,
    entity_type: params.entityType,
    entity_id: params.entityId,
    details: params.details || {},
    created_at: new Date().toISOString(),
  };
  db.audit_logs.unshift(entry);
  saveDb(db);
  return entry;
}

export function createNotification(params: {
  userId: string;
  eventType: string;
  title: string;
  message: string;
  dedupeKey?: string;
}): NotificationItem {
  const db = getDb();
  if (params.dedupeKey) {
    const existing = db.notifications.find(
      (n) =>
        n.user_id === params.userId &&
        n.event_type === params.dedupeKey
    );
    if (existing) {
      return existing;
    }
  }
  const item: NotificationItem = {
    id: crypto.randomUUID(),
    user_id: params.userId,
    event_type: params.dedupeKey || params.eventType,
    title: params.title,
    message: params.message,
    channel: "in_app_and_email",
    is_read: false,
    created_at: new Date().toISOString(),
  };
  db.notifications.unshift(item);
  saveDb(db);
  return item;
}

// ============================================================================
// 1. COMPTES, AUTHENTIFICATION & SÉCURITÉ DES PROFILS
// ============================================================================

export function sanitizePublicProfile(
  profile: Profile
): Omit<Profile, "password_hash"> {
  const { password_hash: _hidden, ...safe } = profile;
  void _hidden;
  return safe;
}

export function registerLearnerAccount(input: {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone?: string;
  organization?: string;
  jobTitle?: string;
  returnTo?: string;
}): {
  user: Omit<Profile, "password_hash">;
  returnTo: string;
} {
  const db = getDb();
  const normalizedEmail = input.email.trim().toLowerCase();

  if (!normalizedEmail || !normalizedEmail.includes("@")) {
    throw new Error("Veuillez saisir une adresse e-mail valide.");
  }
  if (!input.firstName.trim() || !input.lastName.trim()) {
    throw new Error("Le nom et le prénom sont obligatoires.");
  }
  if (!input.password || input.password.length < 8) {
    throw new Error(
      "Le mot de passe doit contenir au moins 8 caractères pour votre sécurité."
    );
  }

  const existing = db.profiles.find(
    (p) => p.email.toLowerCase() === normalizedEmail
  );
  if (existing) {
    throw new Error(
      "Un compte existe déjà avec cette adresse e-mail. Veuillez vous connecter pour reprendre votre inscription."
    );
  }

  const now = new Date().toISOString();
  const newProfile: Profile = {
    id: crypto.randomUUID(),
    email: normalizedEmail,
    password_hash: input.password,
    first_name: input.firstName.trim(),
    last_name: input.lastName.trim(),
    phone: input.phone?.trim(),
    organization: input.organization?.trim(),
    job_title: input.jobTitle?.trim(),
    country: "Burkina Faso",
    role: "learner",
    email_verified: true,
    consent_privacy_policy: true,
    is_active: true,
    created_at: now,
    updated_at: now,
  };

  db.profiles.push(newProfile);
  saveDb(db);

  createNotification({
    userId: newProfile.id,
    eventType: "ACCOUNT_CREATED",
    title: "Bienvenue sur LYNX ACADEMY",
    message: `Bonjour ${newProfile.first_name}, votre compte personnel LYNX ACADEMY (EHS LYNX AFRIK) est actif.`,
  });

  recordAuditLog({
    actor: newProfile,
    action: "USER_REGISTERED",
    entityType: "profile",
    entityId: newProfile.id,
    details: { returnTo: input.returnTo || "/espace-apprenant" },
  });

  return {
    user: sanitizePublicProfile(newProfile),
    returnTo: input.returnTo || "/espace-apprenant",
  };
}

export function authenticateUser(
  email: string,
  password: string
): Omit<Profile, "password_hash"> {
  const db = getDb();
  const normalized = email.trim().toLowerCase();
  const profile = db.profiles.find(
    (p) => p.email.toLowerCase() === normalized && p.is_active
  );
  if (!profile || profile.password_hash !== password) {
    throw new Error("Identifiants incorrects ou compte inactif.");
  }
  return sanitizePublicProfile(profile);
}

export function getUserById(
  userId: string
): Omit<Profile, "password_hash"> | null {
  const db = getDb();
  const found = db.profiles.find((p) => p.id === userId && p.is_active);
  return found ? sanitizePublicProfile(found) : null;
}

// ============================================================================
// 2. CATALOGUE DES FORMATIONS, SESSIONS & PROGRAMME
// ============================================================================

export function getPublicCourses(filters?: {
  search?: string;
  level?: string;
  modality?: string;
  ohtaOnly?: boolean;
}): Course[] {
  const db = getDb();
  return db.courses.filter((c) => {
    if (c.status !== "published") return false;
    if (filters?.ohtaOnly && !c.is_ohta_module) return false;
    if (filters?.level && filters.level !== "all" && c.level !== filters.level) {
      return false;
    }
    if (
      filters?.modality &&
      filters.modality !== "all" &&
      c.modality !== filters.modality
    ) {
      return false;
    }
    if (filters?.search) {
      const q = filters.search.toLowerCase();
      const match =
        c.code.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.subtitle.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });
}

export function getCourseBySlugOrId(identifier: string): {
  course: Course;
  instructor: Instructor | undefined;
  sessions: CourseSession[];
  chaptersOutline: Array<
    Omit<Chapter, "lessons"> & {
      lessons: Array<{
        id: string;
        title: string;
        summary: string;
        duration_minutes: number;
        position: number;
        is_preview: boolean;
      }>;
    }
  >;
  relatedCourses: Course[];
} | null {
  const db = getDb();
  const course = db.courses.find(
    (c) =>
      c.slug === identifier ||
      c.id === identifier ||
      c.code.toLowerCase() === identifier.toLowerCase()
  );
  if (!course) return null;

  const instructor = db.instructors.find((i) => i.id === course.instructor_id);
  const sessions = db.course_sessions.filter((s) => s.course_id === course.id);
  const chapters = db.chapters
    .filter((ch) => ch.course_id === course.id && ch.is_published)
    .sort((a, b) => a.position - b.position)
    .map((ch) => ({
      id: ch.id,
      course_id: ch.course_id,
      title: ch.title,
      description: ch.description,
      objectives: ch.objectives,
      estimated_duration: ch.estimated_duration,
      position: ch.position,
      is_published: ch.is_published,
      // Le programme peut être aperçu publiquement, mais le contenu markdown complet des leçons non-preview est protégé
      lessons: ch.lessons
        .filter((l) => l.is_published)
        .sort((a, b) => a.position - b.position)
        .map((l) => ({
          id: l.id,
          title: l.title,
          summary: l.summary,
          duration_minutes: l.duration_minutes,
          position: l.position,
          is_preview: l.is_preview,
        })),
    }));

  const relatedCourses = db.courses
    .filter(
      (c) =>
        c.id !== course.id &&
        c.status === "published" &&
        (c.category_name === course.category_name ||
          c.is_ohta_module === course.is_ohta_module)
    )
    .slice(0, 3);

  return {
    course,
    instructor,
    sessions,
    chaptersOutline: chapters,
    relatedCourses,
  };
}

export function adminCreateOrUpdateCourse(
  actor: Pick<Profile, "id" | "email" | "role">,
  input: {
    id?: string;
    code: string;
    title: string;
    slug?: string;
    subtitle: string;
    description: string;
    category_name: string;
    level: CourseLevel;
    language?: string;
    modality: CourseModality;
    duration_label?: string;
    price_xof: number;
    is_free: boolean;
    is_ohta_module?: boolean;
    ohta_track_type?: OhtaTrackType;
    instructor_id?: string;
    target_audience?: string[];
    prerequisites?: string[];
    learning_objectives?: string[];
    certification_info?: string;
    financing_info?: string;
    is_featured?: boolean;
    status?: CourseStatus;
  }
): Course {
  if (actor.role !== "admin") {
    throw new Error("Accès refusé : seuls les administrateurs peuvent créer ou modifier une formation.");
  }

  const db = getDb();
  const now = new Date().toISOString();
  const normalizedCode = input.code.trim().toUpperCase();
  const finalPrice = input.is_free ? 0 : Math.max(0, Math.round(input.price_xof));

  if (input.id) {
    const idx = db.courses.findIndex((c) => c.id === input.id);
    if (idx === -1) throw new Error("Formation introuvable.");
    const existing = db.courses[idx];
    const updated: Course = {
      ...existing,
      code: normalizedCode,
      title: input.title.trim(),
      slug: input.slug?.trim() || existing.slug,
      subtitle: input.subtitle.trim(),
      description: input.description.trim(),
      category_name: input.category_name.trim(),
      level: input.level,
      language: input.language || existing.language,
      modality: input.modality,
      duration_label: input.duration_label ?? existing.duration_label,
      price_xof: finalPrice,
      is_free: input.is_free,
      is_ohta_module: input.is_ohta_module ?? existing.is_ohta_module,
      ohta_track_type: input.ohta_track_type ?? existing.ohta_track_type,
      instructor_id: input.instructor_id || existing.instructor_id,
      target_audience: input.target_audience ?? existing.target_audience,
      prerequisites: input.prerequisites ?? existing.prerequisites,
      learning_objectives:
        input.learning_objectives ?? existing.learning_objectives,
      certification_info:
        input.certification_info ?? existing.certification_info,
      financing_info: input.financing_info ?? existing.financing_info,
      is_featured: input.is_featured ?? existing.is_featured,
      status: input.status ?? existing.status,
      updated_at: now,
    };
    db.courses[idx] = updated;
    saveDb(db);

    recordAuditLog({
      actor,
      action: "COURSE_UPDATED",
      entityType: "course",
      entityId: updated.id,
      details: { code: updated.code, price_xof: updated.price_xof, status: updated.status },
    });

    return updated;
  }

  if (db.courses.some((c) => c.code.toUpperCase() === normalizedCode)) {
    throw new Error(`Une formation avec le code ${normalizedCode} existe déjà.`);
  }

  const generatedSlug =
    input.slug?.trim() ||
    slugify(`${normalizedCode}-${input.title}`);

  const newCourse: Course = {
    id: crypto.randomUUID(),
    code: normalizedCode,
    slug: generatedSlug,
    title: input.title.trim(),
    subtitle: input.subtitle.trim(),
    description: input.description.trim(),
    category_name: input.category_name.trim() || "Hygiène Industrielle & Hygiène Environnementale",
    level: input.level,
    language: input.language || "Français",
    modality: input.modality,
    duration_label: input.duration_label || "Durée configurable par session",
    price_xof: finalPrice,
    currency: "XOF",
    is_free: input.is_free,
    is_ohta_module: Boolean(input.is_ohta_module),
    ohta_track_type: input.ohta_track_type || "none",
    instructor_id:
      input.instructor_id || db.instructors[0]?.id || "00000000-0000-0000-0000-000000000101",
    cover_image_url: "/images/favicon-lynxacademy-grand.fw.png",
    target_audience: input.target_audience?.length
      ? input.target_audience
      : ["Professionnels en Hygiène Industrielle, Environnementale, QHSE, Ingénieurs et Techniciens"],
    prerequisites: input.prerequisites?.length
      ? input.prerequisites
      : ["Aucun prérequis formel n'est défini."],
    learning_objectives: input.learning_objectives?.length
      ? input.learning_objectives
      : ["Acquérir les compétences opérationnelles visées par le programme"],
    evaluation_modalities: {
      evaluation_type: "Évaluation continue et quiz de validation",
      participation_conditions: "Suivi complet des chapitres pédagogiques",
      passing_criteria: "Score minimum de 70 %",
      certificate_nature: input.is_ohta_module
        ? "Certificat officiel soumis à la procédure OHTA"
        : "Attestation de formation LYNX ACADEMY (EHS LYNX AFRIK)",
      certificate_procedure:
        "Vérification des résultats et délivrance dans l'espace apprenant.",
    },
    certification_info:
      input.certification_info ||
      "Attestation LYNX ACADEMY délivrée après validation des acquis.",
    financing_info: input.financing_info,
    faq: [],
    is_featured: input.is_featured ?? true,
    status: input.status || "published",
    seo_title: `${normalizedCode} — ${input.title.trim()} | LYNX ACADEMY`,
    seo_description: input.subtitle.trim(),
    created_at: now,
    updated_at: now,
  };

  db.courses.push(newCourse);
  // Créer un chapitre initial par défaut pour que la formation soit immédiatement exploitable dans le LMS
  db.chapters.push({
    id: `chap-1-${newCourse.id.slice(0, 8)}`,
    course_id: newCourse.id,
    title: `Chapitre 1 — Introduction à ${newCourse.title}`,
    description: newCourse.subtitle,
    objectives: newCourse.learning_objectives,
    estimated_duration: "4 heures",
    position: 1,
    is_published: true,
    lessons: [
      {
        id: `lesson-1-${newCourse.id.slice(0, 8)}`,
        chapter_id: `chap-1-${newCourse.id.slice(0, 8)}`,
        course_id: newCourse.id,
        title: "1.1 Principes fondamentaux et objectifs",
        summary: newCourse.subtitle,
        content_markdown: `### ${newCourse.title}\n\n${newCourse.description}`,
        resources: [],
        duration_minutes: 45,
        position: 1,
        is_preview: false,
        is_published: true,
      },
    ],
  });
  saveDb(db);

  recordAuditLog({
    actor,
    action: "COURSE_CREATED",
    entityType: "course",
    entityId: newCourse.id,
    details: { code: newCourse.code, title: newCourse.title, price_xof: newCourse.price_xof },
  });

  return newCourse;
}

export function adminCreateCourseSession(
  actor: Pick<Profile, "id" | "email" | "role">,
  input: {
    courseId: string;
    label: string;
    startDate?: string;
    endDate?: string;
    registrationDeadline?: string;
    modality: CourseModality;
    locationOrLink?: string;
    maxSeats?: number;
    practicalInfo?: string;
  }
): CourseSession {
  if (actor.role !== "admin") {
    throw new Error("Accès refusé : seuls les administrateurs peuvent programmer des sessions.");
  }
  const db = getDb();
  const course = db.courses.find((c) => c.id === input.courseId);
  if (!course) throw new Error("Formation associée introuvable.");

  const session: CourseSession = {
    id: crypto.randomUUID(),
    course_id: course.id,
    instructor_id: course.instructor_id,
    label: input.label.trim(),
    start_date: input.startDate,
    end_date: input.endDate,
    timezone: "Africa/Ouagadougou",
    registration_deadline: input.registrationDeadline,
    modality: input.modality,
    location_or_link: input.locationOrLink,
    max_seats: input.maxSeats,
    seats_taken: 0,
    status: "open",
    practical_info: input.practicalInfo,
    created_at: new Date().toISOString(),
  };

  db.course_sessions.push(session);
  saveDb(db);

  recordAuditLog({
    actor,
    action: "SESSION_CREATED",
    entityType: "course_session",
    entityId: session.id,
    details: { courseCode: course.code, label: session.label },
  });

  return session;
}

// ============================================================================
// 3. INSCRIPTIONS AUX FORMATIONS & COMMANDES / PAIEMENTS ORANGE MONEY
// ============================================================================

export function initiateCourseEnrollment(params: {
  userId: string;
  courseId: string;
  sessionId?: string;
  customerPhone?: string;
}): {
  requiresPayment: boolean;
  enrollment: Enrollment;
  order?: Order;
  payment?: Payment;
} {
  const db = getDb();
  const user = db.profiles.find((p) => p.id === params.userId && p.is_active);
  if (!user) {
    throw new Error("Authentification requise pour s'inscrire à une formation.");
  }

  const course = db.courses.find(
    (c) => c.id === params.courseId && c.status === "published"
  );
  if (!course) {
    throw new Error("Cette formation n'est pas disponible aux inscriptions.");
  }

  if (params.sessionId) {
    const session = db.course_sessions.find(
      (s) => s.id === params.sessionId && s.course_id === course.id
    );
    if (!session) {
      throw new Error("Session sélectionnée invalide.");
    }
    if (session.status === "closed" || session.status === "cancelled" || session.status === "full") {
      throw new Error("Les inscriptions pour cette session sont fermées ou complètes.");
    }
    if (session.max_seats && session.seats_taken >= session.max_seats) {
      session.status = "full";
      saveDb(db);
      throw new Error("Cette session a atteint sa capacité maximale.");
    }
  }

  // Empêcher les inscriptions actives en double
  const existingEnrollment = db.enrollments.find(
    (e) => e.user_id === user.id && e.course_id === course.id
  );
  if (
    existingEnrollment &&
    (existingEnrollment.status === "active" ||
      existingEnrollment.status === "completed")
  ) {
    throw new Error("Vous êtes déjà inscrit à cette formation.");
  }

  const now = new Date().toISOString();

  // CAS C — FORMATION GRATUITE : activation directe sans paiement
  if (course.is_free || course.price_xof === 0) {
    const activeEnrollment: Enrollment = existingEnrollment
      ? {
          ...existingEnrollment,
          status: "active",
          activated_at: now,
        }
      : {
          id: crypto.randomUUID(),
          user_id: user.id,
          course_id: course.id,
          session_id: params.sessionId,
          status: "active",
          progress_percent: 0,
          completed_lesson_ids: [],
          ohta_exam_status: "not_registered",
          enrolled_at: now,
          activated_at: now,
        };

    if (!existingEnrollment) {
      db.enrollments.push(activeEnrollment);
    }
    if (params.sessionId) {
      const s = db.course_sessions.find((cs) => cs.id === params.sessionId);
      if (s) s.seats_taken += 1;
    }
    saveDb(db);

    createNotification({
      userId: user.id,
      eventType: "COURSE_ENROLLED_FREE",
      title: `Inscription confirmée : ${course.code}`,
      message: `Votre inscription gratuite à « ${course.title} » est active. Vous pouvez accéder immédiatement au contenu pédagogique.`,
      dedupeKey: `ENROLL_ACTIVE_${activeEnrollment.id}`,
    });

    return {
      requiresPayment: false,
      enrollment: activeEnrollment,
    };
  }

  // CAS D — FORMATION PAYANTE : création d'une commande immuable + transaction Orange Money en attente
  const orderId = crypto.randomUUID();
  const orderRef = `CMD-${new Date().getFullYear()}-${Math.random()
    .toString(36)
    .substring(2, 7)
    .toUpperCase()}`;

  const order: Order = {
    id: orderId,
    reference: orderRef,
    user_id: user.id,
    item_type: "course",
    course_id: course.id,
    session_id: params.sessionId,
    amount_xof: course.price_xof,
    currency: "XOF",
    status: "pending",
    customer_phone: params.customerPhone || user.phone || "+226 00 00 00 00",
    items: [
      {
        id: crypto.randomUUID(),
        order_id: orderId,
        item_type: "course",
        item_id: course.id,
        item_code: course.code,
        item_title: course.title,
        unit_price_xof: course.price_xof,
        quantity: 1,
        total_price_xof: course.price_xof,
      },
    ],
    created_at: now,
    updated_at: now,
  };

  db.orders.unshift(order);

  const pendingEnrollment: Enrollment = existingEnrollment
    ? {
        ...existingEnrollment,
        session_id: params.sessionId ?? existingEnrollment.session_id,
        order_id: order.id,
        status: "pending_payment",
      }
    : {
        id: crypto.randomUUID(),
        user_id: user.id,
        course_id: course.id,
        session_id: params.sessionId,
        order_id: order.id,
        status: "pending_payment",
        progress_percent: 0,
        completed_lesson_ids: [],
        ohta_exam_status: "not_registered",
        enrolled_at: now,
      };

  if (!existingEnrollment) {
    db.enrollments.push(pendingEnrollment);
  } else {
    const idx = db.enrollments.findIndex((e) => e.id === existingEnrollment.id);
    db.enrollments[idx] = pendingEnrollment;
  }

  const provider = getPaymentProvider();
  const transactionRef = `OMBF-${Date.now()}-${Math.random()
    .toString(36)
    .substring(2, 7)
    .toUpperCase()}`;
  const providerTxId = `TX-${crypto.randomUUID().slice(0, 10).toUpperCase()}`;

  const payment: Payment = {
    id: crypto.randomUUID(),
    order_id: order.id,
    user_id: user.id,
    provider: "orange_money_bf",
    provider_mode: provider.mode,
    transaction_ref: transactionRef,
    provider_tx_id: providerTxId,
    amount_xof: order.amount_xof,
    currency: "XOF",
    payer_phone: order.customer_phone,
    status: "pending",
    instructions_or_url:
      provider.mode === "sandbox"
        ? `[MODE TEST / SANDBOX ORANGE MONEY BURKINA FASO] Transaction ${transactionRef} (${order.amount_xof} FCFA). L'accès à la formation reste verrouillé tant que le serveur n'a pas reçu et vérifié la notification officielle de paiement.`
        : `Veuillez confirmer le paiement Orange Money de ${order.amount_xof} FCFA sur votre mobile (${order.customer_phone}).`,
    created_at: now,
    updated_at: now,
  };

  db.payments.unshift(payment);
  saveDb(db);

  recordAuditLog({
    actor: user,
    action: "PAYMENT_INITIALIZED",
    entityType: "payment",
    entityId: payment.id,
    details: {
      orderReference: order.reference,
      transactionRef: payment.transaction_ref,
      amountXof: payment.amount_xof,
      courseCode: course.code,
    },
  });

  return {
    requiresPayment: true,
    enrollment: pendingEnrollment,
    order,
    payment,
  };
}

/**
 * Traitement sécurisé, transactionnel et idempotent des notifications de paiement Orange Money.
 * - Vérifie la signature cryptographique (rejette toute notification frauduleuse : Test 07).
 * - Vérifie le montant exact côté serveur.
 * - Garantit l'idempotence stricte (deux notifications identiques ne produisent jamais 2 inscriptions ou 2 encaissements : Test 08).
 * - Gère proprement les échecs et permet de relancer une nouvelle tentative (Test 09).
 */
export function processPaymentWebhookNotification(
  payload: WebhookNotificationPayload
): {
  payment: Payment;
  order: Order;
  alreadyProcessed: boolean;
} {
  const db = getDb();
  const provider = getPaymentProvider();

  const { signature, ...unsignedPayload } = payload;
  const isSignatureValid = provider.verifySignature(unsignedPayload, signature);

  const payment = db.payments.find(
    (p) => p.transaction_ref === payload.transactionRef
  );
  if (!payment) {
    throw new Error("Transaction de paiement introuvable.");
  }

  if (!isSignatureValid) {
    db.payment_events.push({
      id: crypto.randomUUID(),
      payment_id: payment.id,
      idempotency_key: `INVALID_SIG_${Date.now()}_${Math.random()}`,
      event_type: "FRAUDULENT_OR_INVALID_SIGNATURE",
      previous_status: payment.status,
      new_status: payment.status,
      raw_payload: payload as unknown as Record<string, unknown>,
      signature_valid: false,
      created_at: new Date().toISOString(),
    });
    saveDb(db);
    recordAuditLog({
      action: "PAYMENT_WEBHOOK_REJECTED_INVALID_SIGNATURE",
      entityType: "payment",
      entityId: payment.id,
      details: { transactionRef: payload.transactionRef },
    });
    throw new Error(
      "Signature de notification de paiement invalide ou frauduleuse. Opération rejetée."
    );
  }

  // Vérification d'idempotence : si cette clé d'idempotence ou un paiement déjà réussi est rejoué
  const existingEvent = db.payment_events.find(
    (ev) => ev.idempotency_key === payload.idempotencyKey
  );
  const order = db.orders.find((o) => o.id === payment.order_id);
  if (!order) {
    throw new Error("Commande associée introuvable.");
  }

  if (existingEvent || (payment.status === "succeeded" && payload.status === "SUCCESS")) {
    return {
      payment,
      order,
      alreadyProcessed: true,
    };
  }

  // Vérification stricte du montant côté serveur
  if (payload.amountXof !== payment.amount_xof) {
    throw new Error(
      `Anomalie financière : le montant notifié (${payload.amountXof} FCFA) ne correspond pas au montant attendu (${payment.amount_xof} FCFA).`
    );
  }

  const now = new Date().toISOString();
  const previousStatus = payment.status;

  if (payload.status === "SUCCESS") {
    payment.status = "succeeded";
    payment.provider_tx_id = payload.providerTxId || payment.provider_tx_id;
    payment.confirmed_at = now;
    payment.updated_at = now;
    payment.receipt_number =
      payment.receipt_number ||
      `RECU-LYNX-${new Date().getFullYear()}-${payment.id.slice(0, 6).toUpperCase()}`;

    order.status = "paid";
    order.updated_at = now;

    if (order.item_type === "course" && order.course_id) {
      const enrollment = db.enrollments.find(
        (e) => e.user_id === order.user_id && e.course_id === order.course_id
      );
      if (enrollment && enrollment.status !== "active" && enrollment.status !== "completed") {
        enrollment.status = "active";
        enrollment.order_id = order.id;
        enrollment.activated_at = now;
        if (enrollment.session_id) {
          const s = db.course_sessions.find((cs) => cs.id === enrollment.session_id);
          if (s) s.seats_taken += 1;
        }
      }
      const course = db.courses.find((c) => c.id === order.course_id);
      createNotification({
        userId: order.user_id,
        eventType: "PAYMENT_CONFIRMED",
        title: `Paiement confirmé (${payment.amount_xof} FCFA) — ${course?.code || "Formation"}`,
        message: `Votre paiement Orange Money (${payment.transaction_ref}) est validé. Votre accès à la formation « ${course?.title || ""} » est désormais actif.`,
        dedupeKey: `PAYMENT_SUCCESS_${payment.id}`,
      });
    } else if (order.item_type === "webinar" && order.webinar_id) {
      const reg = db.webinar_registrations.find(
        (r) => r.user_id === order.user_id && r.webinar_id === order.webinar_id
      );
      if (reg && reg.status !== "confirmed") {
        reg.status = "confirmed";
        const w = db.webinars.find((wb) => wb.id === order.webinar_id);
        if (w) w.seats_taken += 1;
      }
      createNotification({
        userId: order.user_id,
        eventType: "WEBINAR_PAYMENT_CONFIRMED",
        title: "Inscription au webinaire confirmée",
        message: `Votre paiement de ${payment.amount_xof} FCFA a été validé. Le lien d'accès à la visioconférence est disponible dans votre espace personnel.`,
        dedupeKey: `PAYMENT_SUCCESS_${payment.id}`,
      });
    }
  } else {
    payment.status =
      payload.status === "CANCELLED"
        ? "cancelled"
        : payload.status === "EXPIRED"
          ? "expired"
          : "failed";
    payment.updated_at = now;
    order.status = payload.status === "CANCELLED" ? "cancelled" : "failed";
    order.updated_at = now;

    createNotification({
      userId: order.user_id,
      eventType: "PAYMENT_FAILED",
      title: "Échec ou annulation de paiement",
      message: `La transaction ${payment.transaction_ref} n'a pas abouti (${payment.status}). Vous pouvez relancer proprement le paiement depuis votre espace.`,
      dedupeKey: `PAYMENT_FAILED_${payment.id}_${payload.idempotencyKey}`,
    });
  }

  db.payment_events.push({
    id: crypto.randomUUID(),
    payment_id: payment.id,
    idempotency_key: payload.idempotencyKey,
    event_type: `WEBHOOK_${payload.status}`,
    previous_status: previousStatus,
    new_status: payment.status,
    raw_payload: payload as unknown as Record<string, unknown>,
    signature_valid: true,
    created_at: now,
  });

  saveDb(db);

  recordAuditLog({
    action: `PAYMENT_${payment.status.toUpperCase()}`,
    entityType: "payment",
    entityId: payment.id,
    details: {
      orderId: order.id,
      transactionRef: payment.transaction_ref,
      amountXof: payment.amount_xof,
    },
  });

  return {
    payment,
    order,
    alreadyProcessed: false,
  };
}

export function retryPaymentForOrder(params: {
  userId: string;
  orderId: string;
  customerPhone?: string;
}): Payment {
  const db = getDb();
  const order = db.orders.find(
    (o) => o.id === params.orderId && o.user_id === params.userId
  );
  if (!order) {
    throw new Error("Commande introuvable.");
  }
  if (order.status === "paid") {
    throw new Error("Cette commande a déjà été réglée et validée.");
  }

  const provider = getPaymentProvider();
  const now = new Date().toISOString();
  order.status = "pending";
  order.updated_at = now;

  const newPayment: Payment = {
    id: crypto.randomUUID(),
    order_id: order.id,
    user_id: params.userId,
    provider: "orange_money_bf",
    provider_mode: provider.mode,
    transaction_ref: `OMBF-RETRY-${Date.now()}-${Math.random()
      .toString(36)
      .substring(2, 6)
      .toUpperCase()}`,
    provider_tx_id: `TX-${crypto.randomUUID().slice(0, 10).toUpperCase()}`,
    amount_xof: order.amount_xof,
    currency: "XOF",
    payer_phone: params.customerPhone || order.customer_phone,
    status: "pending",
    instructions_or_url:
      "Nouvelle tentative de paiement initialisée. En attente de confirmation serveur Orange Money.",
    created_at: now,
    updated_at: now,
  };

  db.payments.unshift(newPayment);
  saveDb(db);
  return newPayment;
}

// ============================================================================
// 4. LMS : ACCÈS PROTÉGÉ AUX CONTENUS, PROGRESSION PERSISTANTE & QUIZ
// ============================================================================

export function getAuthorizedCourseLearningContent(params: {
  userId: string;
  courseIdOrSlug: string;
}): {
  course: Course;
  enrollment: Enrollment;
  chapters: Chapter[];
  quiz?: Quiz;
  attempts: QuizAttempt[];
} {
  const db = getDb();
  const user = db.profiles.find((p) => p.id === params.userId && p.is_active);
  if (!user) {
    throw new Error("Authentification requise.");
  }

  const course = db.courses.find(
    (c) =>
      c.id === params.courseIdOrSlug ||
      c.slug === params.courseIdOrSlug ||
      c.code.toLowerCase() === params.courseIdOrSlug.toLowerCase()
  );
  if (!course) {
    throw new Error("Formation introuvable.");
  }

  const enrollment = db.enrollments.find(
    (e) =>
      e.user_id === user.id &&
      e.course_id === course.id &&
      (e.status === "active" || e.status === "completed")
  );

  // Test 06 & Test 10 : Aucun accès aux contenus privés tant que l'inscription n'est pas active (paiement confirmé)
  if (!enrollment && user.role !== "admin") {
    throw new Error(
      "Accès refusé : vous devez disposer d'une inscription active et confirmée pour consulter les contenus privés de cette formation."
    );
  }

  const effectiveEnrollment: Enrollment = enrollment || {
    id: "admin-preview",
    user_id: user.id,
    course_id: course.id,
    status: "active",
    progress_percent: 0,
    completed_lesson_ids: [],
    ohta_exam_status: "not_registered",
    enrolled_at: new Date().toISOString(),
  };

  const chapters = db.chapters
    .filter((ch) => ch.course_id === course.id && ch.is_published)
    .sort((a, b) => a.position - b.position);

  const quiz = db.quizzes.find(
    (q) => q.course_id === course.id && q.is_published
  );
  const attempts = db.quiz_attempts.filter(
    (a) => a.course_id === course.id && a.user_id === user.id
  );

  return {
    course,
    enrollment: effectiveEnrollment,
    chapters,
    quiz,
    attempts,
  };
}

export function markLessonCompleted(params: {
  userId: string;
  courseId: string;
  lessonId: string;
}): Enrollment {
  const db = getDb();
  const enrollment = db.enrollments.find(
    (e) =>
      e.user_id === params.userId &&
      e.course_id === params.courseId &&
      (e.status === "active" || e.status === "completed")
  );
  if (!enrollment) {
    throw new Error(
      "Inscription active introuvable : impossible d'enregistrer la progression."
    );
  }

  const courseChapters = db.chapters.filter(
    (ch) => ch.course_id === params.courseId && ch.is_published
  );
  const allLessons = courseChapters.flatMap((ch) =>
    ch.lessons.filter((l) => l.is_published)
  );
  const targetLesson = allLessons.find((l) => l.id === params.lessonId);
  if (!targetLesson) {
    throw new Error("Leçon introuvable dans cette formation.");
  }

  if (!enrollment.completed_lesson_ids.includes(params.lessonId)) {
    enrollment.completed_lesson_ids.push(params.lessonId);
  }

  const totalCount = Math.max(1, allLessons.length);
  enrollment.progress_percent = Math.min(
    100,
    Math.round((enrollment.completed_lesson_ids.length / totalCount) * 100)
  );

  if (enrollment.progress_percent === 100 && enrollment.status === "active") {
    enrollment.status = "completed";
    enrollment.completed_at = new Date().toISOString();

    const course = db.courses.find((c) => c.id === params.courseId);
    // Test 17 : Ne JAMAIS générer automatiquement un certificat officiel OHTA !
    // Si la formation n'est PAS un module OHTA officiel, on peut émettre une attestation interne LYNX ACADEMY distincte.
    if (course && !course.is_ohta_module) {
      const existingCert = db.certificates.find(
        (cert) =>
          cert.user_id === params.userId &&
          cert.course_id === course.id &&
          cert.kind === "lynx_attestation"
      );
      if (!existingCert) {
        db.certificates.push({
          id: crypto.randomUUID(),
          user_id: params.userId,
          course_id: course.id,
          kind: "lynx_attestation",
          reference_number: `ATTEST-LYNX-${new Date().getFullYear()}-${crypto
            .randomUUID()
            .slice(0, 6)
            .toUpperCase()}`,
          title: `Attestation de suivi interne LYNX ACADEMY — ${course.title}`,
          issuing_authority: "LYNX ACADEMY (EHS LYNX AFRIK)",
          issued_at: new Date().toISOString(),
          notes:
            "Attestation interne de participation propre à LYNX ACADEMY. Distincte de tout certificat officiel OHTA.",
        });
      }
    }
  }

  saveDb(db);
  return enrollment;
}

export function submitInternalQuizAttempt(params: {
  userId: string;
  courseId: string;
  answers: Record<string, number>;
}): QuizAttempt {
  const db = getDb();
  const enrollment = db.enrollments.find(
    (e) =>
      e.user_id === params.userId &&
      e.course_id === params.courseId &&
      (e.status === "active" || e.status === "completed")
  );
  if (!enrollment) {
    throw new Error("Vous devez être inscrit à la formation pour passer ce quiz.");
  }

  const quiz = db.quizzes.find((q) => q.course_id === params.courseId);
  if (!quiz) {
    throw new Error("Aucun quiz configuré pour cette formation.");
  }

  const previousAttempts = db.quiz_attempts.filter(
    (a) => a.quiz_id === quiz.id && a.user_id === params.userId
  );
  if (previousAttempts.length >= quiz.max_attempts) {
    throw new Error(
      `Nombre maximal de tentatives atteint (${quiz.max_attempts}).`
    );
  }

  let correctCount = 0;
  for (const q of quiz.questions) {
    if (params.answers[q.id] === q.correct_index) {
      correctCount += 1;
    }
  }

  const scorePercent = Math.round(
    (correctCount / Math.max(1, quiz.questions.length)) * 100
  );
  const passed = scorePercent >= quiz.passing_score_percent;

  const attempt: QuizAttempt = {
    id: crypto.randomUUID(),
    quiz_id: quiz.id,
    user_id: params.userId,
    course_id: params.courseId,
    score_percent: scorePercent,
    passed,
    answers: params.answers,
    created_at: new Date().toISOString(),
  };

  db.quiz_attempts.push(attempt);
  saveDb(db);
  return attempt;
}

// ============================================================================
// 5. RÈGLES OHTA / ICERTOHTA & ENREGISTREMENT DES CERTIFICATS OFFICIELS
// ============================================================================

export function adminRecordOfficialOhtaResult(params: {
  adminActor: Pick<Profile, "id" | "email" | "role">;
  userId: string;
  courseId: string;
  examStatus: OhtaExamStatus;
  officialCertRef?: string;
  officialFileUrl?: string;
}): {
  enrollment: Enrollment;
  certificate?: CertificateRecord;
} {
  if (params.adminActor.role !== "admin") {
    throw new Error(
      "Seul un administrateur habilité peut enregistrer un résultat ou certificat officiel OHTA vérifié."
    );
  }

  const db = getDb();
  const enrollment = db.enrollments.find(
    (e) => e.user_id === params.userId && e.course_id === params.courseId
  );
  if (!enrollment) {
    throw new Error("Inscription de l'apprenant introuvable pour ce module.");
  }

  const course = db.courses.find((c) => c.id === params.courseId);
  if (!course) {
    throw new Error("Module introuvable.");
  }

  enrollment.ohta_exam_status = params.examStatus;
  let certificate: CertificateRecord | undefined;

  if (params.examStatus === "passed" && params.officialCertRef) {
    enrollment.ohta_official_cert_ref = params.officialCertRef.trim();
    certificate = {
      id: crypto.randomUUID(),
      user_id: params.userId,
      course_id: course.id,
      kind: "ohta_module_certificate",
      reference_number: params.officialCertRef.trim(),
      title: `Certificat officiel de module ${course.code} — ${course.title}`,
      issuing_authority: "OHTA (Procédure officielle vérifiée)",
      issued_at: new Date().toISOString(),
      file_url: params.officialFileUrl,
      verified_by_admin: params.adminActor.id,
      notes:
        "Certificat officiel enregistré par l'administration après confirmation des résultats selon les règles OHTA.",
    };
    db.certificates.push(certificate);

    createNotification({
      userId: params.userId,
      eventType: "OFFICIAL_OHTA_CERTIFICATE_AVAILABLE",
      title: `Certificat officiel ${course.code} enregistré`,
      message: `La référence officielle ${params.officialCertRef} pour le module ${course.code} a été vérifiée et mise à disposition dans votre espace.`,
    });
  }

  saveDb(db);

  recordAuditLog({
    actor: params.adminActor,
    action: "OFFICIAL_OHTA_RESULT_RECORDED",
    entityType: "enrollment",
    entityId: enrollment.id,
    details: {
      courseCode: course.code,
      examStatus: params.examStatus,
      officialCertRef: params.officialCertRef,
    },
  });

  return { enrollment, certificate };
}

export function getUserOhtaTrackStatus(userId: string) {
  const db = getDb();
  const userEnrollments = db.enrollments.filter((e) => e.user_id === userId);
  return computeICertOhtaEligibility(db.courses, userEnrollments);
}

// ============================================================================
// 6. ESPACE FORMATEUR (PÉRIMÈTRE STRICTEMENT AUTORISÉ — TEST 11)
// ============================================================================

export function getInstructorScopedData(actorId: string) {
  const db = getDb();
  const actor = db.profiles.find((p) => p.id === actorId && p.is_active);
  if (!actor || (actor.role !== "instructor" && actor.role !== "admin")) {
    throw new Error("Accès refusé : espace réservé aux formateurs autorisés.");
  }

  const instructorRecord = db.instructors.find(
    (ins) => ins.profile_id === actor.id
  );
  const assignedCourses =
    actor.role === "admin"
      ? db.courses
      : db.courses.filter((c) => c.instructor_id === instructorRecord?.id);

  const assignedCourseIds = new Set(assignedCourses.map((c) => c.id));

  const assignedSessions = db.course_sessions.filter((s) =>
    assignedCourseIds.has(s.course_id)
  );

  // Le formateur ne voit que les apprenants inscrits à SES formations attribuées, sans données financières globales ni secrets
  const scopedLearners = db.enrollments
    .filter(
      (e) =>
        assignedCourseIds.has(e.course_id) &&
        (e.status === "active" || e.status === "completed")
    )
    .map((e) => {
      const learner = db.profiles.find((p) => p.id === e.user_id);
      const course = assignedCourses.find((c) => c.id === e.course_id);
      return {
        enrollmentId: e.id,
        courseId: e.course_id,
        courseCode: course?.code || "",
        courseTitle: course?.title || "",
        learnerName: learner
          ? `${learner.first_name} ${learner.last_name}`
          : "Apprenant",
        learnerEmail: learner?.email || "",
        progressPercent: e.progress_percent,
        status: e.status,
      };
    });

  return {
    instructor: instructorRecord,
    assignedCourses,
    assignedSessions,
    scopedLearners,
    // Aucun accès aux paiements globaux, clés API ou apprenants d'autres formateurs
  };
}

// ============================================================================
// 7. BIBLIOTHÈQUE NUMÉRIQUE (CONTRÔLE D'AUTORISATION SERVEUR — TEST 12)
// ============================================================================

export function accessLibraryResourceFile(params: {
  resourceId: string;
  userId?: string;
}): {
  resource: LibraryResource;
  authorizedDownloadUrl: string;
} {
  const db = getDb();
  const resource = db.library_resources.find((r) => r.id === params.resourceId);
  if (!resource) {
    throw new Error("Ressource documentaire introuvable.");
  }

  const user = params.userId
    ? db.profiles.find((p) => p.id === params.userId && p.is_active)
    : undefined;

  if (resource.access_level === "public") {
    resource.download_count += 1;
    saveDb(db);
    return {
      resource,
      authorizedDownloadUrl: `${resource.file_or_link_url}?token=public-temp-${Date.now()}`,
    };
  }

  if (!user) {
    throw new Error(
      "Authentification requise : veuillez vous connecter pour accéder à cette ressource."
    );
  }

  if (user.role === "admin") {
    resource.download_count += 1;
    saveDb(db);
    return {
      resource,
      authorizedDownloadUrl: `${resource.file_or_link_url}?token=admin-temp-${Date.now()}`,
    };
  }

  if (resource.access_level === "authenticated") {
    resource.download_count += 1;
    saveDb(db);
    return {
      resource,
      authorizedDownloadUrl: `${resource.file_or_link_url}?token=auth-temp-${Date.now()}`,
    };
  }

  if (resource.access_level === "admin_or_instructor") {
    if (user.role !== "instructor") {
      throw new Error(
        "Accès refusé : cette ressource est strictement réservée aux formateurs et à l'administration."
      );
    }
    resource.download_count += 1;
    saveDb(db);
    return {
      resource,
      authorizedDownloadUrl: `${resource.file_or_link_url}?token=instructor-temp-${Date.now()}`,
    };
  }

  if (resource.access_level === "enrolled_course") {
    const hasActiveEnrollment = db.enrollments.some(
      (e) =>
        e.user_id === user.id &&
        (e.status === "active" || e.status === "completed") &&
        (!resource.required_course_id ||
          e.course_id === resource.required_course_id)
    );
    if (!hasActiveEnrollment) {
      throw new Error(
        "Accès refusé : cette ressource privée est réservée aux apprenants inscrits à la formation correspondante."
      );
    }
    resource.download_count += 1;
    saveDb(db);
    return {
      resource,
      authorizedDownloadUrl: `${resource.file_or_link_url}?token=enrolled-temp-${Date.now()}`,
    };
  }

  throw new Error(
    "Accès refusé : vous ne disposez pas des droits requis pour consulter ce document."
  );
}

// ============================================================================
// 8. WEBINAIRES GRATUITS ET PAYANTS (TEST 16)
// ============================================================================

export function registerForWebinar(params: {
  userId: string;
  webinarId: string;
  customerPhone?: string;
}): {
  requiresPayment: boolean;
  registration: WebinarRegistration;
  order?: Order;
  payment?: Payment;
} {
  const db = getDb();
  const user = db.profiles.find((p) => p.id === params.userId && p.is_active);
  if (!user) {
    throw new Error("Authentification requise pour s'inscrire au webinaire.");
  }

  const webinar = db.webinars.find(
    (w) => w.id === params.webinarId && w.status === "published"
  );
  if (!webinar) {
    throw new Error("Ce webinaire n'est pas ouvert aux inscriptions.");
  }

  if (webinar.max_capacity && webinar.seats_taken >= webinar.max_capacity) {
    throw new Error("Ce webinaire est complet.");
  }

  const existing = db.webinar_registrations.find(
    (r) => r.user_id === user.id && r.webinar_id === webinar.id
  );
  if (existing && existing.status === "confirmed") {
    throw new Error("Vous êtes déjà inscrit à ce webinaire.");
  }

  const now = new Date().toISOString();

  if (webinar.is_free || webinar.price_xof === 0) {
    const reg: WebinarRegistration = existing
      ? { ...existing, status: "confirmed" }
      : {
          id: crypto.randomUUID(),
          webinar_id: webinar.id,
          user_id: user.id,
          status: "confirmed",
          attended: false,
          registered_at: now,
        };
    if (!existing) {
      db.webinar_registrations.push(reg);
    }
    webinar.seats_taken += 1;
    saveDb(db);

    createNotification({
      userId: user.id,
      eventType: "WEBINAR_REGISTERED_FREE",
      title: `Inscription confirmée : ${webinar.title}`,
      message:
        "Votre place est réservée. Le lien de visioconférence protégé est accessible dans votre espace personnel.",
    });

    return { requiresPayment: false, registration: reg };
  }

  // Webinaire payant : mêmes règles financières strictes qu'une formation (Test 16)
  const orderId = crypto.randomUUID();
  const order: Order = {
    id: orderId,
    reference: `WEB-${new Date().getFullYear()}-${Math.random()
      .toString(36)
      .substring(2, 7)
      .toUpperCase()}`,
    user_id: user.id,
    item_type: "webinar",
    webinar_id: webinar.id,
    amount_xof: webinar.price_xof,
    currency: "XOF",
    status: "pending",
    customer_phone: params.customerPhone || user.phone || "+226 00 00 00 00",
    items: [
      {
        id: crypto.randomUUID(),
        order_id: orderId,
        item_type: "webinar",
        item_id: webinar.id,
        item_code: "WEBINAIRE",
        item_title: webinar.title,
        unit_price_xof: webinar.price_xof,
        quantity: 1,
        total_price_xof: webinar.price_xof,
      },
    ],
    created_at: now,
    updated_at: now,
  };
  db.orders.unshift(order);

  const pendingReg: WebinarRegistration = existing
    ? { ...existing, order_id: order.id, status: "pending_payment" }
    : {
        id: crypto.randomUUID(),
        webinar_id: webinar.id,
        user_id: user.id,
        order_id: order.id,
        status: "pending_payment",
        attended: false,
        registered_at: now,
      };
  if (!existing) {
    db.webinar_registrations.push(pendingReg);
  }

  const provider = getPaymentProvider();
  const payment: Payment = {
    id: crypto.randomUUID(),
    order_id: order.id,
    user_id: user.id,
    provider: "orange_money_bf",
    provider_mode: provider.mode,
    transaction_ref: `OMBF-WEB-${Date.now()}-${Math.random()
      .toString(36)
      .substring(2, 6)
      .toUpperCase()}`,
    provider_tx_id: `TX-${crypto.randomUUID().slice(0, 10).toUpperCase()}`,
    amount_xof: order.amount_xof,
    currency: "XOF",
    payer_phone: order.customer_phone,
    status: "pending",
    instructions_or_url:
      "Paiement du webinaire en attente de confirmation serveur Orange Money.",
    created_at: now,
    updated_at: now,
  };
  db.payments.unshift(payment);
  saveDb(db);

  return {
    requiresPayment: true,
    registration: pendingReg,
    order,
    payment,
  };
}

export function getAuthorizedWebinarAccessLink(params: {
  userId: string;
  webinarId: string;
}): string {
  const db = getDb();
  const reg = db.webinar_registrations.find(
    (r) =>
      r.user_id === params.userId &&
      r.webinar_id === params.webinarId &&
      r.status === "confirmed"
  );
  if (!reg) {
    throw new Error(
      "Accès refusé : le lien de visioconférence est réservé aux participants dont l'inscription est confirmée."
    );
  }
  const webinar = db.webinars.find((w) => w.id === params.webinarId);
  if (!webinar) throw new Error("Webinaire introuvable.");
  return webinar.zoom_meeting_url;
}

// ============================================================================
// 9. ADMINISTRATION : CMS, FORMATEURS, RESSOURCES, WEBINAIRES & MÉTRIQUES
// ============================================================================

export function getAdminDashboardMetrics() {
  const db = getDb();
  const learners = db.profiles.filter((p) => p.role === "learner");
  const activeCourses = db.courses.filter((c) => c.status === "published");
  const scheduledSessions = db.course_sessions.filter(
    (s) => s.status === "open" || s.status === "scheduled"
  );
  const upcomingWebinars = db.webinars.filter((w) => w.status === "published");
  const confirmedPaidEnrollments = db.enrollments.filter((e) => {
    if (e.status !== "active" && e.status !== "completed") return false;
    const course = db.courses.find((c) => c.id === e.course_id);
    return course && !course.is_free;
  });
  const confirmedPayments = db.payments.filter((p) => p.status === "succeeded");
  const pendingPayments = db.payments.filter(
    (p) => p.status === "pending" || p.status === "processing"
  );
  const confirmedRevenueXof = confirmedPayments.reduce(
    (sum, p) => sum + p.amount_xof,
    0
  );
  const activeEnrollments = db.enrollments.filter(
    (e) => e.status === "active" || e.status === "completed"
  );
  const avgProgress =
    activeEnrollments.length > 0
      ? Math.round(
          activeEnrollments.reduce((s, e) => s + e.progress_percent, 0) /
            activeEnrollments.length
        )
      : 0;

  return {
    totalLearners: learners.length,
    totalEnrollments: activeEnrollments.length,
    activeCoursesCount: activeCourses.length,
    scheduledSessionsCount: scheduledSessions.length,
    upcomingWebinarsCount: upcomingWebinars.length,
    confirmedPaidEnrollmentsCount: confirmedPaidEnrollments.length,
    confirmedRevenueXof,
    pendingPaymentsCount: pendingPayments.length,
    averageProgressPercent: avgProgress,
  };
}

export function adminUpdateSiteSettings(
  actor: Pick<Profile, "id" | "email" | "role">,
  updates: Partial<SiteSettings>
): SiteSettings {
  if (actor.role !== "admin") {
    throw new Error("Accès refusé.");
  }
  const db = getDb();
  db.site_settings = {
    ...db.site_settings,
    ...updates,
    id: "global",
    updated_at: new Date().toISOString(),
  };
  saveDb(db);
  recordAuditLog({
    actor,
    action: "SITE_SETTINGS_UPDATED",
    entityType: "site_settings",
    entityId: "global",
  });
  return db.site_settings;
}

export function adminUpdateInstructor(
  actor: Pick<Profile, "id" | "email" | "role">,
  instructorId: string,
  updates: Partial<Instructor>
): Instructor {
  if (actor.role !== "admin") {
    throw new Error("Accès refusé.");
  }
  const db = getDb();
  const idx = db.instructors.findIndex((i) => i.id === instructorId);
  if (idx === -1) throw new Error("Formateur introuvable.");
  db.instructors[idx] = {
    ...db.instructors[idx],
    ...updates,
    id: instructorId,
    updated_at: new Date().toISOString(),
  };
  saveDb(db);
  recordAuditLog({
    actor,
    action: "INSTRUCTOR_UPDATED",
    entityType: "instructor",
    entityId: instructorId,
  });
  return db.instructors[idx];
}

export function adminCreateLibraryResource(
  actor: Pick<Profile, "id" | "email" | "role">,
  input: {
    title: string;
    description: string;
    category: string;
    resource_type: LibraryResource["resource_type"];
    author_or_organization: string;
    access_level: ResourceAccessLevel;
    required_course_id?: string;
    file_or_link_url: string;
    usage_rights: string;
  }
): LibraryResource {
  if (actor.role !== "admin" && actor.role !== "instructor") {
    throw new Error("Accès refusé.");
  }
  const db = getDb();
  const resource: LibraryResource = {
    id: crypto.randomUUID(),
    slug: slugify(`${input.title}-${Date.now().toString().slice(-4)}`),
    title: input.title.trim(),
    description: input.description.trim(),
    category: input.category.trim(),
    resource_type: input.resource_type,
    author_or_organization: input.author_or_organization.trim(),
    published_date: new Date().getFullYear().toString(),
    keywords: [input.category],
    language: "Français",
    file_or_link_url: input.file_or_link_url.trim(),
    access_level: input.access_level,
    required_course_id: input.required_course_id,
    usage_rights: input.usage_rights.trim(),
    download_count: 0,
    created_at: new Date().toISOString(),
  };
  db.library_resources.unshift(resource);
  saveDb(db);
  recordAuditLog({
    actor,
    action: "LIBRARY_RESOURCE_CREATED",
    entityType: "library_resource",
    entityId: resource.id,
    details: { title: resource.title, access_level: resource.access_level },
  });
  return resource;
}

export function adminCreateWebinar(
  actor: Pick<Profile, "id" | "email" | "role">,
  input: {
    title: string;
    description: string;
    topic: string;
    speaker_name: string;
    speaker_title: string;
    scheduled_at?: string;
    duration_minutes: number;
    max_capacity?: number;
    is_free: boolean;
    price_xof: number;
    zoom_meeting_url: string;
  }
): Webinar {
  if (actor.role !== "admin") {
    throw new Error("Accès refusé.");
  }
  const db = getDb();
  const webinar: Webinar = {
    id: crypto.randomUUID(),
    slug: slugify(`${input.title}-${Date.now().toString().slice(-4)}`),
    title: input.title.trim(),
    description: input.description.trim(),
    topic: input.topic.trim(),
    speaker_name: input.speaker_name.trim(),
    speaker_title: input.speaker_title.trim(),
    cover_image_url: "/images/favicon-lynxacademy-grand.fw.png",
    scheduled_at: input.scheduled_at,
    timezone: "Africa/Ouagadougou",
    duration_minutes: input.duration_minutes || 90,
    max_capacity: input.max_capacity,
    seats_taken: 0,
    is_free: input.is_free,
    price_xof: input.is_free ? 0 : Math.max(0, Math.round(input.price_xof)),
    status: "published",
    zoom_meeting_url: input.zoom_meeting_url.trim(),
    created_at: new Date().toISOString(),
  };
  db.webinars.unshift(webinar);
  saveDb(db);
  recordAuditLog({
    actor,
    action: "WEBINAR_CREATED",
    entityType: "webinar",
    entityId: webinar.id,
    details: { title: webinar.title, is_free: webinar.is_free },
  });
  return webinar;
}

export function adminCreateNewsPost(
  actor: Pick<Profile, "id" | "email" | "role">,
  input: {
    title: string;
    excerpt: string;
    content: string;
    category: string;
  }
): NewsPost {
  if (actor.role !== "admin") {
    throw new Error("Accès refusé.");
  }
  const db = getDb();
  const post: NewsPost = {
    id: crypto.randomUUID(),
    slug: slugify(`${input.title}-${Date.now().toString().slice(-4)}`),
    title: input.title.trim(),
    excerpt: input.excerpt.trim(),
    content: input.content.trim(),
    category: input.category.trim() || "Actualités",
    cover_image_url: "/images/favicon-lynxacademy-grand.fw.png",
    is_published: true,
    published_at: new Date().toISOString(),
  };
  db.news_posts.unshift(post);
  saveDb(db);
  return post;
}

// ============================================================================
// 10. CANDIDATURES À L'ÉQUIPE PÉDAGOGIQUE (DIRECTION ACADÉMIQUE)
// ============================================================================

export function submitInstructorApplication(input: {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  city?: string;
  linkedinUrl?: string;
  cvOrPortfolioUrl?: string;
  highestDegree: string;
  certifications?: string;
  yearsExperience: number;
  expertiseDomains: string[];
  targetPrograms: string[];
  teachingExperience: string;
  motivation: string;
}): InstructorApplication {
  const email = input.email.trim().toLowerCase();
  if (!input.firstName.trim() || !input.lastName.trim()) {
    throw new Error("Le nom et le prénom sont obligatoires.");
  }
  if (!email || !email.includes("@")) {
    throw new Error("Veuillez saisir une adresse e-mail valide.");
  }
  if (!input.phone.trim()) {
    throw new Error("Le numéro de téléphone / WhatsApp est obligatoire.");
  }
  if (!input.highestDegree.trim()) {
    throw new Error("Veuillez indiquer votre diplôme le plus élevé.");
  }
  if (!input.expertiseDomains.length) {
    throw new Error(
      "Veuillez sélectionner au moins un domaine d'expertise."
    );
  }
  if (!input.motivation.trim() || input.motivation.trim().length < 20) {
    throw new Error(
      "Veuillez détailler votre motivation et votre proposition de valeur pédagogique (minimum 20 caractères)."
    );
  }

  const db = getDb();
  if (!Array.isArray(db.instructor_applications)) {
    db.instructor_applications = [];
  }

  const now = new Date().toISOString();
  const application: InstructorApplication = {
    id: crypto.randomUUID(),
    reference: `CAND-ACAD-${new Date().getFullYear()}-${Math.random()
      .toString(36)
      .substring(2, 6)
      .toUpperCase()}`,
    first_name: input.firstName.trim(),
    last_name: input.lastName.trim(),
    email,
    phone: input.phone.trim(),
    country: input.country.trim() || "Burkina Faso",
    city: input.city?.trim(),
    linkedin_url: input.linkedinUrl?.trim(),
    cv_or_portfolio_url: input.cvOrPortfolioUrl?.trim(),
    highest_degree: input.highestDegree.trim(),
    certifications: input.certifications?.trim(),
    years_experience: Math.max(0, Math.round(input.yearsExperience || 0)),
    expertise_domains: input.expertiseDomains,
    target_programs: input.targetPrograms.length
      ? input.targetPrograms
      : ["iCertOHTA"],
    teaching_experience: input.teachingExperience.trim(),
    motivation: input.motivation.trim(),
    status: "pending",
    created_at: now,
  };

  db.instructor_applications.unshift(application);
  saveDb(db);

  recordAuditLog({
    action: "INSTRUCTOR_APPLICATION_SUBMITTED",
    entityType: "instructor_application",
    entityId: application.id,
    details: {
      reference: application.reference,
      candidateEmail: application.email,
      highestDegree: application.highest_degree,
    },
  });

  return application;
}

export function adminUpdateInstructorApplicationStatus(
  actor: Pick<Profile, "id" | "email" | "role">,
  applicationId: string,
  status: InstructorApplicationStatus,
  adminNotes?: string
): InstructorApplication {
  if (actor.role !== "admin") {
    throw new Error("Accès refusé : réservé à la Direction Académique / Administration.");
  }
  const db = getDb();
  const app = (db.instructor_applications || []).find(
    (a) => a.id === applicationId
  );
  if (!app) {
    throw new Error("Dossier de candidature introuvable.");
  }
  app.status = status;
  if (adminNotes !== undefined) {
    app.admin_notes = adminNotes.trim();
  }
  app.reviewed_at = new Date().toISOString();
  saveDb(db);

  recordAuditLog({
    actor,
    action: "INSTRUCTOR_APPLICATION_REVIEWED",
    entityType: "instructor_application",
    entityId: app.id,
    details: { reference: app.reference, status },
  });

  return app;
}
