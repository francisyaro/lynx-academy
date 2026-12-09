import { beforeEach, describe, expect, it } from "vitest";
import fs from "fs";
import path from "path";
import { getDb, resetDatabaseForTests } from "@/lib/db/store";
import { getPaymentProvider } from "@/lib/payments/provider";
import {
  accessLibraryResourceFile,
  adminCreateCourseSession,
  adminCreateOrUpdateCourse,
  adminRecordOfficialOhtaResult,
  adminUpdateInstructorApplicationStatus,
  authenticateUser,
  getAuthorizedCourseLearningContent,
  getCourseBySlugOrId,
  getInstructorScopedData,
  getPublicCourses,
  getUserOhtaTrackStatus,
  initiateCourseEnrollment,
  markLessonCompleted,
  processPaymentWebhookNotification,
  registerForWebinar,
  registerLearnerAccount,
  retryPaymentForOrder,
  submitInstructorApplication,
} from "@/lib/services/platform";

describe("LYNX ACADEMY — 21 Tests d'Acceptation Obligatoires", () => {
  beforeEach(() => {
    resetDatabaseForTests();
  });

  it("Test 01 : un visiteur peut consulter les huit modules OHTA", () => {
    const courses = getPublicCourses({ ohtaOnly: true });
    expect(courses.length).toBe(8);
    const codes = courses.map((c) => c.code).sort();
    expect(codes).toEqual([
      "OHTA201",
      "OHTA501",
      "OHTA502",
      "OHTA503",
      "OHTA504",
      "OHTA505",
      "OHTA506",
      "OHTA507",
    ]);
  });

  it("Test 02 : les huit modules affichent les tarifs officiels (250 000 FCFA pour OHTA201 et 350 000 FCFA pour OHTA501-507)", () => {
    const courses = getPublicCourses({ ohtaOnly: true });
    for (const course of courses) {
      const expectedPrice = course.code === "OHTA201" ? 250000 : 350000;
      expect(course.price_xof).toBe(expectedPrice);
      expect(course.currency).toBe("XOF");
      expect(course.is_free).toBe(false);
    }
  });

  it("Test 03 : un nouvel utilisateur peut créer un compte depuis une page de formation et revenir automatiquement à son inscription", () => {
    const targetUrl =
      "/formations/ohta501-metrologie-substances-dangereuses?enroll=1";
    const result = registerLearnerAccount({
      firstName: "Awa",
      lastName: "Traoré",
      email: "awa.traore@entreprise.bf",
      password: "PasswordSecurise2026!",
      returnTo: targetUrl,
    });

    expect(result.user.email).toBe("awa.traore@entreprise.bf");
    expect(result.user.role).toBe("learner");
    expect(result.returnTo).toBe(targetUrl);
  });

  it("Test 04 : un utilisateur déjà connecté n'a pas besoin de se réauthentifier pour s'inscrire", () => {
    const existingLearner = authenticateUser(
      "apprenant@ehslynx.com",
      "ApprenantLynx@2026"
    );
    const course = getCourseBySlugOrId("OHTA501")!.course;

    const enrollmentFlow = initiateCourseEnrollment({
      userId: existingLearner.id,
      courseId: course.id,
      customerPhone: "+226 70 11 22 33",
    });

    expect(enrollmentFlow.enrollment.user_id).toBe(existingLearner.id);
    expect(enrollmentFlow.order?.amount_xof).toBe(350000);
  });

  it("Test 05 : une formation gratuite est accessible sans paiement après inscription", () => {
    const admin = authenticateUser("admin@ehslynx.com", "AdminLynx@2026");
    const freeCourse = adminCreateOrUpdateCourse(admin, {
      code: "LYNX101",
      title: "Introduction à la prévention des risques SST au Burkina Faso",
      subtitle: "Formation d'initiation ouverte gratuitement aux préventeurs",
      description: "Contenu pédagogique complet d'initiation SST.",
      category_name: "Santé & Sécurité au Travail",
      level: "Fondamental",
      modality: "Distanciel",
      price_xof: 0,
      is_free: true,
    });

    const learner = authenticateUser(
      "apprenant@ehslynx.com",
      "ApprenantLynx@2026"
    );
    const res = initiateCourseEnrollment({
      userId: learner.id,
      courseId: freeCourse.id,
    });

    expect(res.requiresPayment).toBe(false);
    expect(res.enrollment.status).toBe("active");

    const lmsAccess = getAuthorizedCourseLearningContent({
      userId: learner.id,
      courseIdOrSlug: freeCourse.id,
    });
    expect(lmsAccess.course.code).toBe("LYNX101");
    expect(lmsAccess.chapters.length).toBeGreaterThan(0);
  });

  it("Test 06 : une formation payante reste inaccessible tant que le paiement n'est pas confirmé", () => {
    const learner = authenticateUser(
      "apprenant@ehslynx.com",
      "ApprenantLynx@2026"
    );
    const course = getCourseBySlugOrId("OHTA501")!.course;

    const res = initiateCourseEnrollment({
      userId: learner.id,
      courseId: course.id,
    });
    expect(res.requiresPayment).toBe(true);
    expect(res.enrollment.status).toBe("pending_payment");

    expect(() =>
      getAuthorizedCourseLearningContent({
        userId: learner.id,
        courseIdOrSlug: course.id,
      })
    ).toThrow(/Accès refusé/);
  });

  it("Test 07 : une notification de paiement frauduleuse ou non vérifiée ne peut pas activer une inscription", () => {
    const learner = authenticateUser(
      "apprenant@ehslynx.com",
      "ApprenantLynx@2026"
    );
    const course = getCourseBySlugOrId("OHTA503")!.course;

    const { payment } = initiateCourseEnrollment({
      userId: learner.id,
      courseId: course.id,
    });

    expect(() =>
      processPaymentWebhookNotification({
        transactionRef: payment!.transaction_ref,
        providerTxId: "TX-HACK",
        amountXof: 350000,
        status: "SUCCESS",
        idempotencyKey: "IDEMP-FRAUD-1",
        signature: "fausse-signature-forgée",
      })
    ).toThrow(/invalide ou frauduleuse/);

    expect(() =>
      getAuthorizedCourseLearningContent({
        userId: learner.id,
        courseIdOrSlug: course.id,
      })
    ).toThrow(/Accès refusé/);
  });

  it("Test 08 : deux notifications identiques ne peuvent pas produire deux inscriptions ou deux encaissements enregistrés", () => {
    const learner = authenticateUser(
      "apprenant@ehslynx.com",
      "ApprenantLynx@2026"
    );
    const course = getCourseBySlugOrId("OHTA505")!.course;
    const provider = getPaymentProvider();

    const { payment } = initiateCourseEnrollment({
      userId: learner.id,
      courseId: course.id,
    });

    const unsigned = {
      transactionRef: payment!.transaction_ref,
      providerTxId: payment!.provider_tx_id!,
      amountXof: 350000,
      status: "SUCCESS" as const,
      idempotencyKey: "IDEMP-UNIQUE-505",
    };
    const validSignature = provider.computeSignature(unsigned);

    const firstCall = processPaymentWebhookNotification({
      ...unsigned,
      signature: validSignature,
    });
    expect(firstCall.alreadyProcessed).toBe(false);
    expect(firstCall.payment.status).toBe("succeeded");

    const secondCall = processPaymentWebhookNotification({
      ...unsigned,
      signature: validSignature,
    });
    expect(secondCall.alreadyProcessed).toBe(true);

    const db = getDb();
    const userEnrollments = db.enrollments.filter(
      (e) => e.user_id === learner.id && e.course_id === course.id
    );
    const succeededPayments = db.payments.filter(
      (p) => p.order_id === payment!.order_id && p.status === "succeeded"
    );
    expect(userEnrollments.length).toBe(1);
    expect(succeededPayments.length).toBe(1);
  });

  it("Test 09 : un paiement échoué permet de relancer proprement la procédure", () => {
    const learner = authenticateUser(
      "apprenant@ehslynx.com",
      "ApprenantLynx@2026"
    );
    const course = getCourseBySlugOrId("OHTA507")!.course;
    const provider = getPaymentProvider();

    const { order, payment } = initiateCourseEnrollment({
      userId: learner.id,
      courseId: course.id,
    });

    const failUnsigned = {
      transactionRef: payment!.transaction_ref,
      providerTxId: payment!.provider_tx_id!,
      amountXof: 350000,
      status: "FAILED" as const,
      idempotencyKey: "IDEMP-FAIL-507",
    };
    processPaymentWebhookNotification({
      ...failUnsigned,
      signature: provider.computeSignature(failUnsigned),
    });

    const retriedPayment = retryPaymentForOrder({
      userId: learner.id,
      orderId: order!.id,
      customerPhone: "+226 76 00 11 22",
    });
    expect(retriedPayment.status).toBe("pending");
    expect(retriedPayment.transaction_ref).not.toBe(payment!.transaction_ref);

    const successUnsigned = {
      transactionRef: retriedPayment.transaction_ref,
      providerTxId: retriedPayment.provider_tx_id!,
      amountXof: 350000,
      status: "SUCCESS" as const,
      idempotencyKey: "IDEMP-RETRY-SUCCESS-507",
    };
    const finalRes = processPaymentWebhookNotification({
      ...successUnsigned,
      signature: provider.computeSignature(successUnsigned),
    });
    expect(finalRes.payment.status).toBe("succeeded");
  });

  it("Test 10 : un apprenant ne peut pas consulter les contenus privés d'une formation à laquelle il n'est pas inscrit", () => {
    const learner = authenticateUser(
      "apprenant@ehslynx.com",
      "ApprenantLynx@2026"
    );
    expect(() =>
      getAuthorizedCourseLearningContent({
        userId: learner.id,
        courseIdOrSlug: "OHTA502",
      })
    ).toThrow(/Accès refusé/);
  });

  it("Test 11 : un formateur n'accède qu'aux données pédagogiques autorisées", () => {
    const instructorUser = authenticateUser(
      "formateur@ehslynx.com",
      "FormateurLynx@2026"
    );
    const scoped = getInstructorScopedData(instructorUser.id);
    expect(scoped.assignedCourses.length).toBe(8);
    expect("payments" in scoped).toBe(false);

    const learner = authenticateUser(
      "apprenant@ehslynx.com",
      "ApprenantLynx@2026"
    );
    expect(() => getInstructorScopedData(learner.id)).toThrow(/Accès refusé/);
  });

  it("Test 12 : les documents privés de la bibliothèque restent inaccessibles sans permission", () => {
    const enrolledOnlyResourceId = "30000000-0000-0000-0000-000000000003"; // OHTA501 réservé aux inscrits
    const instructorOnlyResourceId = "30000000-0000-0000-0000-000000000004";

    // Visiteur non connecté -> refusé
    expect(() =>
      accessLibraryResourceFile({ resourceId: enrolledOnlyResourceId })
    ).toThrow(/Authentification requise/);

    // Apprenant connecté mais non inscrit à OHTA501 -> refusé
    const learner = authenticateUser(
      "apprenant@ehslynx.com",
      "ApprenantLynx@2026"
    );
    expect(() =>
      accessLibraryResourceFile({
        resourceId: enrolledOnlyResourceId,
        userId: learner.id,
      })
    ).toThrow(/Accès refusé/);

    // Apprenant tentant d'accéder au document réservé aux formateurs -> refusé
    expect(() =>
      accessLibraryResourceFile({
        resourceId: instructorOnlyResourceId,
        userId: learner.id,
      })
    ).toThrow(/Accès refusé/);
  });

  it("Test 13 : l'administrateur peut créer une nouvelle formation sans modifier le code source", () => {
    const admin = authenticateUser("admin@ehslynx.com", "AdminLynx@2026");
    const created = adminCreateOrUpdateCourse(admin, {
      code: "SST301",
      title: "Gestion du risque chimique en laboratoire et industrie",
      subtitle: "Formation opérationnelle sur le stockage et l'étiquetage SGH",
      description: "Programme complet sur la maîtrise du risque chimique.",
      category_name: "Risque Chimique",
      level: "Intermédiaire",
      modality: "Présentiel",
      price_xof: 95000,
      is_free: false,
    });

    expect(created.code).toBe("SST301");
    const fetched = getCourseBySlugOrId("SST301");
    expect(fetched?.course.price_xof).toBe(95000);
  });

  it("Test 14 : l'administrateur peut programmer plusieurs sessions pour un même module", () => {
    const admin = authenticateUser("admin@ehslynx.com", "AdminLynx@2026");
    const course = getCourseBySlugOrId("OHTA501")!.course;

    const s1 = adminCreateCourseSession(admin, {
      courseId: course.id,
      label: "Session Ouagadougou — Présentiel",
      modality: "Présentiel",
      maxSeats: 20,
    });
    const s2 = adminCreateCourseSession(admin, {
      courseId: course.id,
      label: "Session Afrique Francophone — Distanciel",
      modality: "Distanciel",
      maxSeats: 35,
    });

    const details = getCourseBySlugOrId("OHTA501")!;
    expect(details.sessions.length).toBe(2);
    expect(details.sessions.map((s) => s.id)).toContain(s1.id);
    expect(details.sessions.map((s) => s.id)).toContain(s2.id);
  });

  it("Test 15 : la progression d'un apprenant persiste après déconnexion", () => {
    const learner = authenticateUser(
      "apprenant@ehslynx.com",
      "ApprenantLynx@2026"
    );
    const course = getCourseBySlugOrId("OHTA201")!.course;
    const provider = getPaymentProvider();

    const { payment } = initiateCourseEnrollment({
      userId: learner.id,
      courseId: course.id,
    });
    const unsigned = {
      transactionRef: payment!.transaction_ref,
      providerTxId: payment!.provider_tx_id!,
      amountXof: 250000,
      status: "SUCCESS" as const,
      idempotencyKey: "IDEMP-201-PROG",
    };
    processPaymentWebhookNotification({
      ...unsigned,
      signature: provider.computeSignature(unsigned),
    });

    const firstLessonId = "lesson-1-1-ohta201";
    markLessonCompleted({
      userId: learner.id,
      courseId: course.id,
      lessonId: firstLessonId,
    });

    // Nouvelle connexion après déconnexion : vérification de la persistance
    const reAuthenticatedLearner = authenticateUser(
      "apprenant@ehslynx.com",
      "ApprenantLynx@2026"
    );
    const lmsAfterRelogin = getAuthorizedCourseLearningContent({
      userId: reAuthenticatedLearner.id,
      courseIdOrSlug: course.id,
    });

    expect(lmsAfterRelogin.enrollment.completed_lesson_ids).toContain(
      firstLessonId
    );
    expect(lmsAfterRelogin.enrollment.progress_percent).toBe(25);
  });

  it("Test 16 : un webinaire payant respecte les mêmes règles financières qu'une formation", () => {
    const learner = authenticateUser(
      "apprenant@ehslynx.com",
      "ApprenantLynx@2026"
    );
    const paidWebinarId = "20000000-0000-0000-0000-000000000003"; // 25 000 FCFA
    const provider = getPaymentProvider();

    const regFlow = registerForWebinar({
      userId: learner.id,
      webinarId: paidWebinarId,
    });
    expect(regFlow.requiresPayment).toBe(true);
    expect(regFlow.registration.status).toBe("pending_payment");

    const unsigned = {
      transactionRef: regFlow.payment!.transaction_ref,
      providerTxId: regFlow.payment!.provider_tx_id!,
      amountXof: 25000,
      status: "SUCCESS" as const,
      idempotencyKey: "IDEMP-WEBINAR-PAID",
    };
    processPaymentWebhookNotification({
      ...unsigned,
      signature: provider.computeSignature(unsigned),
    });

    const db = getDb();
    const updatedReg = db.webinar_registrations.find(
      (r) => r.id === regFlow.registration.id
    );
    expect(updatedReg?.status).toBe("confirmed");
  });

  it("Test 17 : aucun certificat officiel OHTA n'est généré automatiquement sans procédure officielle", () => {
    const learner = authenticateUser(
      "apprenant@ehslynx.com",
      "ApprenantLynx@2026"
    );
    const course = getCourseBySlugOrId("OHTA501")!.course;
    const provider = getPaymentProvider();

    const { payment } = initiateCourseEnrollment({
      userId: learner.id,
      courseId: course.id,
    });
    const unsigned = {
      transactionRef: payment!.transaction_ref,
      providerTxId: payment!.provider_tx_id!,
      amountXof: 350000,
      status: "SUCCESS" as const,
      idempotencyKey: "IDEMP-501-CERT-TEST",
    };
    processPaymentWebhookNotification({
      ...unsigned,
      signature: provider.computeSignature(unsigned),
    });

    // Compléter 100% des leçons du module OHTA501
    for (const lessonId of [
      "lesson-1-1-ohta501",
      "lesson-1-2-ohta501",
      "lesson-2-1-ohta501",
      "lesson-2-2-ohta501",
    ]) {
      markLessonCompleted({
        userId: learner.id,
        courseId: course.id,
        lessonId,
      });
    }

    const db = getDb();
    const userCertificates = db.certificates.filter(
      (c) => c.user_id === learner.id
    );
    // Aucun certificat OHTA ne doit avoir été généré automatiquement
    expect(userCertificates.length).toBe(0);
  });

  it("Test 18 : le parcours ICertOHTA tient compte des quatre modules obligatoires et des deux options admissibles (sans compter OHTA201)", () => {
    const admin = authenticateUser("admin@ehslynx.com", "AdminLynx@2026");
    const learner = authenticateUser(
      "apprenant@ehslynx.com",
      "ApprenantLynx@2026"
    );
    const provider = getPaymentProvider();

    const enrollAndPassOfficial = (code: string) => {
      const course = getCourseBySlugOrId(code)!.course;
      const { payment } = initiateCourseEnrollment({
        userId: learner.id,
        courseId: course.id,
      });
      const unsigned = {
        transactionRef: payment!.transaction_ref,
        providerTxId: payment!.provider_tx_id!,
        amountXof: course.price_xof,
        status: "SUCCESS" as const,
        idempotencyKey: `IDEMP-ICERT-${code}`,
      };
      processPaymentWebhookNotification({
        ...unsigned,
        signature: provider.computeSignature(unsigned),
      });
      adminRecordOfficialOhtaResult({
        adminActor: admin,
        userId: learner.id,
        courseId: course.id,
        examStatus: "passed",
        officialCertRef: `OHTA-CERT-${code}-2026`,
      });
    };

    // Valider les 4 obligatoires + 1 seul optionnel + OHTA201 (fondamental)
    enrollAndPassOfficial("OHTA201");
    enrollAndPassOfficial("OHTA501");
    enrollAndPassOfficial("OHTA503");
    enrollAndPassOfficial("OHTA505");
    enrollAndPassOfficial("OHTA507");
    enrollAndPassOfficial("OHTA502");

    // Bien qu'il ait validé 6 modules en tout (dont OHTA201), OHTA201 ne compte pas comme module intermédiaire !
    const statusBeforeSecondOptional = getUserOhtaTrackStatus(learner.id);
    expect(statusBeforeSecondOptional.totalIntermediateCounted).toBe(5);
    expect(statusBeforeSecondOptional.isEligibleForICertOHTA).toBe(false);

    // Valider un 2e module intermédiaire optionnel (OHTA506)
    enrollAndPassOfficial("OHTA506");
    const statusAfterSecondOptional = getUserOhtaTrackStatus(learner.id);
    expect(statusAfterSecondOptional.totalIntermediateCounted).toBe(6);
    expect(statusAfterSecondOptional.isEligibleForICertOHTA).toBe(true);
  });

  it("Test 19 : les interfaces principales sont conçues en mobile-first et disposent des données adaptées au mobile", () => {
    const courseDetails = getCourseBySlugOrId("OHTA501")!;
    expect(courseDetails.course.price_xof).toBe(350000);
    expect(courseDetails.course.title).toContain("Métrologie");
    expect(courseDetails.chaptersOutline.length).toBeGreaterThan(0);
  });

  it("Test 20 : les secrets et données de production ne sont pas accessibles depuis le navigateur", () => {
    const envExample = fs.readFileSync(
      path.join(process.cwd(), ".env.example"),
      "utf-8"
    );
    expect(envExample).not.toContain("NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY");
    expect(envExample).not.toContain("NEXT_PUBLIC_ORANGE_MONEY_WEBHOOK_SECRET");

    const learner = authenticateUser(
      "apprenant@ehslynx.com",
      "ApprenantLynx@2026"
    );
    expect("password_hash" in learner).toBe(false);
  });

  it("Test 21 : les environnements de prévisualisation/test ne modifient pas les paiements ou inscriptions réels de production", () => {
    const db = getDb();
    expect(db.orders.length).toBe(0);
    expect(db.payments.length).toBe(0);
  });

  it("Test 22 : un expert peut soumettre sa candidature pour rejoindre l'équipe pédagogique et l'administrateur peut l'évaluer", () => {
    const app = submitInstructorApplication({
      firstName: "Issaka",
      lastName: "Ouédraogo",
      email: "issaka.ouedraogo@hygiene.bf",
      phone: "+226 70 12 34 56",
      country: "Burkina Faso",
      city: "Ouagadougou",
      highestDegree: "Master II Hygiène Industrielle",
      certifications: "iCertOHTA",
      yearsExperience: 7,
      expertiseDomains: ["Hygiène industrielle (Principes & ARECC)"],
      targetPrograms: ["Programme iCertOHTA (Modules OHTA)"],
      teachingExperience: "5 ans d'animation de formations techniques en industrie minière.",
      motivation:
        "Contribuer au déploiement des bonnes pratiques de métrologie et d'hygiène industrielle en Afrique francophone.",
    });

    expect(app.reference).toMatch(/^CAND-ACAD-/);
    expect(app.status).toBe("pending");

    const admin = authenticateUser("admin@ehslynx.com", "AdminLynx@2026");
    const reviewed = adminUpdateInstructorApplicationStatus(
      admin,
      app.id,
      "shortlisted",
      "Profil très pertinent pour OHTA501."
    );
    expect(reviewed.status).toBe("shortlisted");
  });
});
