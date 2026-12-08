"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Award,
  Bell,
  BookOpen,
  CheckCircle2,
  CreditCard,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  LayoutDashboard,
  PlayCircle,
  RefreshCw,
  ShieldCheck,
  User,
  Video,
} from "lucide-react";
import { formatDateFR, formatXOF } from "@/lib/utils/format";
import type { ICertOhtaProgressSummary } from "@/lib/utils/format";
import type {
  CertificateRecord,
  Course,
  Enrollment,
  LibraryResource,
  NotificationItem,
  Order,
  Payment,
  Profile,
  Webinar,
  WebinarRegistration,
} from "@/types/database";

interface LearnerDashboardViewProps {
  user: Omit<Profile, "password_hash">;
  enrollments: Array<{
    enrollment: Enrollment;
    course: Course;
  }>;
  webinarRegs: Array<{
    registration: WebinarRegistration;
    webinar: Webinar;
  }>;
  orders: Order[];
  payments: Payment[];
  certificates: CertificateRecord[];
  notifications: NotificationItem[];
  ohtaSummary: ICertOhtaProgressSummary;
  libraryResources: LibraryResource[];
}

type LearnerTab =
  | "dashboard"
  | "courses"
  | "webinars"
  | "ohta"
  | "payments"
  | "certificates"
  | "library"
  | "profile";

export function LearnerDashboardView({
  user,
  enrollments,
  webinarRegs,
  orders,
  payments,
  certificates,
  notifications,
  ohtaSummary,
  libraryResources,
}: LearnerDashboardViewProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<LearnerTab>("dashboard");
  const [loadingAction, setLoadingAction] = useState<string | null>(null);

  const activeEnrollments = enrollments.filter(
    (e) =>
      e.enrollment.status === "active" || e.enrollment.status === "completed"
  );

  async function handleRetryPayment(orderId: string) {
    setLoadingAction(orderId);
    try {
      const res = await fetch("/api/enrollments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "retry_payment",
          orderId,
        }),
      });
      if (res.ok) {
        router.refresh();
      }
    } finally {
      setLoadingAction(null);
    }
  }

  async function handleSimulateConfirm(payment: Payment) {
    setLoadingAction(payment.id);
    try {
      await fetch("/api/payments/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sandboxSimulate: true,
          paymentId: payment.id,
          transactionRef: payment.transaction_ref,
          outcome: "SUCCESS",
        }),
      });
      router.refresh();
    } finally {
      setLoadingAction(null);
    }
  }

  const navItems: Array<{
    id: LearnerTab;
    label: string;
    icon: React.ReactNode;
  }> = [
    {
      id: "dashboard",
      label: "Tableau de bord",
      icon: <LayoutDashboard className="w-4 h-4" />,
    },
    {
      id: "courses",
      label: "Mes formations",
      icon: <GraduationCap className="w-4 h-4" />,
    },
    {
      id: "ohta",
      label: "Mon parcours OHTA",
      icon: <Award className="w-4 h-4" />,
    },
    {
      id: "webinars",
      label: "Mes webinaires",
      icon: <Video className="w-4 h-4" />,
    },
    {
      id: "library",
      label: "Bibliothèque",
      icon: <BookOpen className="w-4 h-4" />,
    },
    {
      id: "payments",
      label: "Mes paiements",
      icon: <CreditCard className="w-4 h-4" />,
    },
    {
      id: "certificates",
      label: "Mes certificats & attestations",
      icon: <FileText className="w-4 h-4" />,
    },
    {
      id: "profile",
      label: "Mon profil",
      icon: <User className="w-4 h-4" />,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* En-tête Espace Personnel */}
      <div className="bg-gradient-to-r from-[#2e1065] via-[#4c1d95] to-[#1e3a8a] rounded-3xl p-7 sm:p-9 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-300">
            Espace Personnel Sécurisé — LYNX ACADEMY
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold">
            Bienvenue, {user.first_name} {user.last_name}
          </h1>
          <p className="text-xs sm:text-sm text-violet-100">
            {user.job_title || "Apprenant"} •{" "}
            {user.organization || "Professionnel Hygiène Industrielle"} ({user.country})
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/formations"
            className="px-4 py-2.5 rounded-xl text-xs font-extrabold bg-cyan-400 text-slate-950 hover:bg-cyan-300 transition"
          >
            + S&apos;inscrire à un nouveau module
          </Link>
        </div>
      </div>

      {/* Navigation par onglets (Mobile-First scrollable) */}
      <div className="flex overflow-x-auto gap-2 pb-2 border-b border-slate-200">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveTab(item.id)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold shrink-0 transition cursor-pointer ${
              activeTab === item.id
                ? "bg-[#5b21b6] text-white shadow-sm"
                : "bg-white text-slate-700 border border-slate-200 hover:bg-violet-50"
            }`}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </div>

      {/* ONGLET 1 : TABLEAU DE BORD */}
      {activeTab === "dashboard" && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <span className="text-xs font-bold uppercase text-slate-400">
                Formations actives
              </span>
              <div className="text-3xl font-extrabold text-[#4c1d95] mt-1">
                {activeEnrollments.length}
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <span className="text-xs font-bold uppercase text-slate-400">
                Modules ICertOHTA validés
              </span>
              <div className="text-3xl font-extrabold text-emerald-700 mt-1">
                {ohtaSummary.totalIntermediateCounted} /{" "}
                {ohtaSummary.requiredIntermediateTotal}
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <span className="text-xs font-bold uppercase text-slate-400">
                Webinaires inscrits
              </span>
              <div className="text-3xl font-extrabold text-cyan-700 mt-1">
                {webinarRegs.length}
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <span className="text-xs font-bold uppercase text-slate-400">
                Certificats &amp; Attestations
              </span>
              <div className="text-3xl font-extrabold text-slate-900 mt-1">
                {certificates.length}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-slate-900">
                  Mes formations en cours
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveTab("courses")}
                  className="text-xs font-bold text-[#5b21b6] hover:underline"
                >
                  Tout voir →
                </button>
              </div>

              {enrollments.length === 0 ? (
                <div className="p-8 text-center bg-slate-50 rounded-2xl space-y-3">
                  <p className="text-sm text-slate-600">
                    Vous n&apos;êtes inscrit à aucune formation pour le moment.
                  </p>
                  <Link
                    href="/formations"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-[#5b21b6] text-white"
                  >
                    Découvrir les 8 modules OHTA
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {enrollments.map(({ enrollment, course }) => (
                    <div
                      key={enrollment.id}
                      className="p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-md text-xs font-extrabold bg-violet-100 text-[#5b21b6]">
                            {course.code}
                          </span>
                          <span
                            className={`text-xs font-bold ${
                              enrollment.status === "active" ||
                              enrollment.status === "completed"
                                ? "text-emerald-700"
                                : "text-amber-700"
                            }`}
                          >
                            {enrollment.status === "pending_payment"
                              ? "En attente de confirmation paiement"
                              : `Progression : ${enrollment.progress_percent}%`}
                          </span>
                        </div>
                        <div className="font-bold text-slate-900 text-sm">
                          {course.title}
                        </div>
                      </div>

                      {enrollment.status === "active" ||
                      enrollment.status === "completed" ? (
                        <Link
                          href={`/espace-apprenant/cours/${course.slug}`}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#5b21b6] text-white hover:bg-[#4c1d95] shrink-0"
                        >
                          <PlayCircle className="w-4 h-4 text-cyan-300" />
                          Continuer ma formation
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setActiveTab("payments")}
                          className="px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-100 text-amber-950 shrink-0"
                        >
                          Vérifier le paiement
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
              <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                <Bell className="w-5 h-5 text-[#5b21b6]" />
                Notifications utiles
              </h2>
              {notifications.length === 0 ? (
                <p className="text-xs text-slate-500">Aucune notification.</p>
              ) : (
                <div className="space-y-3">
                  {notifications.slice(0, 5).map((n) => (
                    <div
                      key={n.id}
                      className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1"
                    >
                      <div className="text-xs font-bold text-[#4c1d95]">
                        {n.title}
                      </div>
                      <p className="text-xs text-slate-600">{n.message}</p>
                      <span className="block text-[10px] text-slate-400">
                        {formatDateFR(n.created_at, true)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ONGLET 2 : MES FORMATIONS */}
      {activeTab === "courses" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <h2 className="text-xl font-extrabold text-slate-900">
            Mes formations inscrites
          </h2>
          {enrollments.length === 0 ? (
            <p className="text-sm text-slate-600">
              Aucune inscription enregistrée.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {enrollments.map(({ enrollment, course }) => (
                <div
                  key={enrollment.id}
                  className="p-6 rounded-2xl border border-slate-200 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-lg text-xs font-extrabold bg-[#5b21b6] text-white">
                        {course.code}
                      </span>
                      <span className="text-xs font-semibold text-slate-500">
                        Modalité : {course.modality}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {course.title}
                    </h3>
                    <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                      <div
                        className="bg-emerald-600 h-full rounded-full transition-all"
                        style={{ width: `${enrollment.progress_percent}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-slate-600 font-semibold">
                      <span>
                        Statut :{" "}
                        {enrollment.status === "active"
                          ? "En cours"
                          : enrollment.status === "completed"
                            ? "Terminée"
                            : "Paiement en attente"}
                      </span>
                      <span>{enrollment.progress_percent}% complété</span>
                    </div>
                  </div>

                  {enrollment.status === "active" ||
                  enrollment.status === "completed" ? (
                    <Link
                      href={`/espace-apprenant/cours/${course.slug}`}
                      className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-extrabold bg-[#5b21b6] text-white hover:bg-[#4c1d95]"
                    >
                      <PlayCircle className="w-4 h-4 text-cyan-300" />
                      Continuer ma formation (Lecteur LMS)
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveTab("payments")}
                      className="w-full py-2.5 px-4 rounded-xl text-xs font-bold bg-amber-100 text-amber-900"
                    >
                      Finaliser / Vérifier le paiement Orange Money
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ONGLET 3 : MON PARCOURS OHTA & ICERTOHTA */}
      {activeTab === "ohta" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <span className="text-xs font-bold uppercase text-[#5b21b6]">
                Suivi Pédagogique &amp; Réglementaire
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900">
                Mon Parcours OHTA &amp; Situation vis-à-vis d&apos;ICertOHTA
              </h2>
            </div>
            <div
              className={`px-4 py-2 rounded-xl text-xs font-extrabold ${
                ohtaSummary.isEligibleForICertOHTA
                  ? "bg-emerald-100 text-emerald-900 border border-emerald-300"
                  : "bg-violet-50 text-[#5b21b6] border border-violet-200"
              }`}
            >
              {ohtaSummary.isEligibleForICertOHTA
                ? "Critères des 6 modules intermédiaires atteints (Sous réserve validation OHTA)"
                : `${ohtaSummary.totalIntermediateCounted} / 6 modules intermédiaires officiellement validés`}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-violet-50/50 border border-violet-200 space-y-3">
              <h3 className="text-sm font-extrabold text-[#4c1d95]">
                1. Modules obligatoires (4 requis)
              </h3>
              <ul className="space-y-2 text-xs">
                {ohtaSummary.mandatoryCodes.map((code) => {
                  const passed =
                    ohtaSummary.passedMandatoryCodes.includes(code);
                  const enrolled = ohtaSummary.enrolledCodes.includes(code);
                  return (
                    <li
                      key={code}
                      className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-slate-200"
                    >
                      <span className="font-bold">{code}</span>
                      <span
                        className={`font-semibold ${
                          passed
                            ? "text-emerald-700"
                            : enrolled
                              ? "text-cyan-700"
                              : "text-slate-400"
                        }`}
                      >
                        {passed
                          ? "Réussi officiellement"
                          : enrolled
                            ? "En cours de suivi"
                            : "Restant à valider"}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-cyan-50/50 border border-cyan-200 space-y-3">
              <h3 className="text-sm font-extrabold text-cyan-900">
                2. Modules optionnels (2 minimum requis)
              </h3>
              <ul className="space-y-2 text-xs">
                {ohtaSummary.optionalCodes.map((code) => {
                  const passed = ohtaSummary.passedOptionalCodes.includes(code);
                  const enrolled = ohtaSummary.enrolledCodes.includes(code);
                  return (
                    <li
                      key={code}
                      className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-slate-200"
                    >
                      <span className="font-bold">{code}</span>
                      <span
                        className={`font-semibold ${
                          passed
                            ? "text-emerald-700"
                            : enrolled
                              ? "text-cyan-700"
                              : "text-slate-400"
                        }`}
                      >
                        {passed
                          ? "Réussi officiellement"
                          : enrolled
                            ? "En cours de suivi"
                            : "Option disponible"}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <p className="text-[11px] text-cyan-900 font-medium">
                Options restantes à valider :{" "}
                <strong>{ohtaSummary.remainingOptionalCount}</strong>
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-emerald-50/50 border border-emerald-200 space-y-3">
              <h3 className="text-sm font-extrabold text-emerald-900">
                3. Module fondamental (Hors quota des 6)
              </h3>
              <div className="p-3 rounded-xl bg-white border border-slate-200 flex items-center justify-between text-xs">
                <span className="font-bold">OHTA201</span>
                <span className="font-semibold text-emerald-800">
                  {ohtaSummary.passedFoundationCodes.includes("OHTA201")
                    ? "Réussi officiellement"
                    : ohtaSummary.enrolledCodes.includes("OHTA201")
                      ? "En cours de suivi"
                      : "Non suivi"}
                </span>
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                Conformément aux règles OHTA, OHTA201 est un module fondamental
                et n&apos;est pas comptabilisé parmi les 6 modules
                intermédiaires requis pour ICertOHTA.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ONGLET 4 : MES WEBINAIRES */}
      {activeTab === "webinars" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <h2 className="text-xl font-extrabold text-slate-900">
            Mes webinaires inscrits &amp; accès Zoom protégés
          </h2>
          {webinarRegs.length === 0 ? (
            <p className="text-sm text-slate-600">
              Vous n&apos;êtes inscrit à aucun webinaire.
            </p>
          ) : (
            <div className="space-y-4">
              {webinarRegs.map(({ registration, webinar }) => (
                <div
                  key={registration.id}
                  className="p-5 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <span className="text-xs font-bold text-[#5b21b6]">
                      {webinar.topic}
                    </span>
                    <h3 className="font-bold text-slate-900">{webinar.title}</h3>
                    <p className="text-xs text-slate-500">
                      Statut :{" "}
                      <strong>
                        {registration.status === "confirmed"
                          ? "Confirmé"
                          : "Paiement en attente"}
                      </strong>
                    </p>
                  </div>
                  {registration.status === "confirmed" && (
                    <a
                      href={webinar.zoom_meeting_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-[#5b21b6] text-white"
                    >
                      Rejoindre sur Zoom
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ONGLET 5 : BIBLIOTHÈQUE */}
      {activeTab === "library" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <h2 className="text-xl font-extrabold text-slate-900">
            Ressources documentaires disponibles pour mon compte
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {libraryResources.map((res) => (
              <div
                key={res.id}
                className="p-5 rounded-2xl border border-slate-200 flex items-center justify-between gap-4"
              >
                <div>
                  <span className="text-xs font-bold text-[#5b21b6]">
                    {res.resource_type}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900">
                    {res.title}
                  </h3>
                </div>
                <a
                  href={`/api/library/${res.id}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-violet-50 text-[#5b21b6] shrink-0"
                >
                  <Download className="w-3.5 h-3.5" />
                  Ouvrir
                </a>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ONGLET 6 : MES PAIEMENTS & JUSTIFICATIFS */}
      {activeTab === "payments" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <h2 className="text-xl font-extrabold text-slate-900">
            Historique de mes paiements Orange Money &amp; Commandes
          </h2>
          {payments.length === 0 ? (
            <p className="text-sm text-slate-600">
              Aucune transaction enregistrée.
            </p>
          ) : (
            <div className="space-y-4">
              {payments.map((p) => {
                const order = orders.find((o) => o.id === p.order_id);
                return (
                  <div
                    key={p.id}
                    className="p-5 rounded-2xl border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-slate-800">
                          {p.transaction_ref}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-md text-xs font-bold ${
                            p.status === "succeeded"
                              ? "bg-emerald-100 text-emerald-800"
                              : p.status === "pending"
                                ? "bg-amber-100 text-amber-900"
                                : "bg-red-100 text-red-800"
                          }`}
                        >
                          {p.status === "succeeded"
                            ? "Réussie (Confirmée serveur)"
                            : p.status === "pending"
                              ? "En attente de confirmation"
                              : "Échouée / Annulée"}
                        </span>
                      </div>
                      <div className="text-sm font-bold text-slate-900">
                        {order?.items[0]?.item_title || "Commande"} —{" "}
                        {formatXOF(p.amount_xof)}
                      </div>
                      <div className="text-xs text-slate-500">
                        Mode : {p.provider_mode.toUpperCase()} • Téléphone :{" "}
                        {p.payer_phone}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {p.status === "succeeded" && p.receipt_number && (
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                          <CheckCircle2 className="w-4 h-4" />
                          Reçu : {p.receipt_number}
                        </span>
                      )}

                      {p.status === "pending" &&
                        p.provider_mode === "sandbox" && (
                          <button
                            type="button"
                            disabled={loadingAction === p.id}
                            onClick={() => handleSimulateConfirm(p)}
                            className="px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-700 text-white"
                          >
                            {loadingAction === p.id
                              ? "Validation..."
                              : "Simuler Confirmation Serveur (Sandbox)"}
                          </button>
                        )}

                      {(p.status === "failed" ||
                        p.status === "cancelled" ||
                        p.status === "expired") && (
                        <button
                          type="button"
                          disabled={loadingAction === p.order_id}
                          onClick={() => handleRetryPayment(p.order_id)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#5b21b6] text-white"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          Relancer le paiement
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ONGLET 7 : MES CERTIFICATS & ATTESTATIONS */}
      {activeTab === "certificates" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="space-y-1">
            <h2 className="text-xl font-extrabold text-slate-900">
              Mes certificats officiels OHTA et attestations LYNX ACADEMY
            </h2>
            <p className="text-xs text-slate-500">
              Conformément aux règles en vigueur, aucun certificat officiel OHTA
              n&apos;est généré automatiquement : seuls les certificats
              officiels vérifiés et enregistrés après procédure officielle
              apparaissent ici.
            </p>
          </div>

          {certificates.length === 0 ? (
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
              Aucun certificat ou attestation disponible pour le moment.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {certificates.map((cert) => (
                <div
                  key={cert.id}
                  className="p-5 rounded-2xl border border-slate-200 space-y-2"
                >
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-md text-xs font-bold ${
                      cert.kind === "ohta_module_certificate"
                        ? "bg-violet-100 text-[#5b21b6]"
                        : "bg-emerald-100 text-emerald-800"
                    }`}
                  >
                    {cert.kind === "ohta_module_certificate"
                      ? "Certificat Officiel de Module OHTA"
                      : "Attestation Interne LYNX ACADEMY"}
                  </span>
                  <h3 className="font-bold text-slate-900">{cert.title}</h3>
                  <div className="text-xs text-slate-600">
                    Référence officielle :{" "}
                    <strong className="font-mono">
                      {cert.reference_number}
                    </strong>
                  </div>
                  <div className="text-xs text-slate-500">
                    Autorité : {cert.issuing_authority} • Date :{" "}
                    {formatDateFR(cert.issued_at)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ONGLET 8 : MON PROFIL */}
      {activeTab === "profile" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4 max-w-2xl">
          <h2 className="text-xl font-extrabold text-slate-900">
            Informations de mon profil
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="p-3.5 rounded-xl bg-slate-50">
              <span className="block text-xs text-slate-400 font-bold">
                Nom complet
              </span>
              <span className="font-semibold">
                {user.first_name} {user.last_name}
              </span>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50">
              <span className="block text-xs text-slate-400 font-bold">
                Adresse e-mail
              </span>
              <span className="font-semibold">{user.email}</span>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50">
              <span className="block text-xs text-slate-400 font-bold">
                Téléphone
              </span>
              <span className="font-semibold">
                {user.phone || "Non renseigné"}
              </span>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50">
              <span className="block text-xs text-slate-400 font-bold">
                Pays
              </span>
              <span className="font-semibold">{user.country}</span>
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>
              Compte protégé conformément à la loi burkinabè n° 037-2026/ALP.
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
