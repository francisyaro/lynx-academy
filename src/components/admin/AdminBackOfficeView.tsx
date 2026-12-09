"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  CreditCard,
  Download,
  FileSpreadsheet,
  GraduationCap,
  LayoutDashboard,
  Newspaper,
  PlusCircle,
  Settings,
  ShieldCheck,
  Users,
  Video,
} from "lucide-react";
import { formatDateFR, formatXOF } from "@/lib/utils/format";
import type {
  AuditLog,
  Course,
  CourseSession,
  Enrollment,
  Instructor,
  InstructorApplication,
  LibraryResource,
  NewsPost,
  Payment,
  Profile,
  SiteSettings,
  Webinar,
} from "@/types/database";

interface AdminBackOfficeViewProps {
  metrics: {
    totalLearners: number;
    totalEnrollments: number;
    activeCoursesCount: number;
    scheduledSessionsCount: number;
    upcomingWebinarsCount: number;
    confirmedPaidEnrollmentsCount: number;
    confirmedRevenueXof: number;
    pendingPaymentsCount: number;
    averageProgressPercent: number;
  };
  courses: Course[];
  sessions: CourseSession[];
  instructors: Instructor[];
  instructorApplications: InstructorApplication[];
  learners: Array<Omit<Profile, "password_hash">>;
  enrollments: Enrollment[];
  payments: Payment[];
  webinars: Webinar[];
  libraryResources: LibraryResource[];
  newsPosts: NewsPost[];
  siteSettings: SiteSettings;
  auditLogs: AuditLog[];
}

type AdminSection =
  | "overview"
  | "courses"
  | "sessions"
  | "learners_ohta"
  | "instructors"
  | "payments"
  | "webinars_library"
  | "cms_settings"
  | "audit";

export function AdminBackOfficeView({
  metrics,
  courses,
  sessions,
  instructors,
  instructorApplications,
  learners,
  enrollments,
  payments,
  webinars,
  libraryResources,
  newsPosts,
  siteSettings,
  auditLogs,
}: AdminBackOfficeViewProps) {
  const router = useRouter();
  const [section, setSection] = useState<AdminSection>("overview");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Formulaire création / édition formation
  const [editingCourseId, setEditingCourseId] = useState<string>("");
  const [courseCode, setCourseCode] = useState("");
  const [courseTitle, setCourseTitle] = useState("");
  const [courseSubtitle, setCourseSubtitle] = useState("");
  const [courseDesc, setCourseDesc] = useState("");
  const [courseLevel, setCourseLevel] = useState<
    "Fondamental" | "Intermédiaire" | "Avancé"
  >("Intermédiaire");
  const [courseModality, setCourseModality] = useState<
    "Hybride" | "Présentiel" | "Distanciel"
  >("Hybride");
  const [coursePrice, setCoursePrice] = useState(150000);
  const [courseIsFree, setCourseIsFree] = useState(false);

  // Formulaire programmation de session
  const [sessionCourseId, setSessionCourseId] = useState(courses[0]?.id || "");
  const [sessionLabel, setSessionLabel] = useState("");
  const [sessionStartDate, setSessionStartDate] = useState("");
  const [sessionModality, setSessionModality] = useState<
    "Hybride" | "Présentiel" | "Distanciel"
  >("Hybride");
  const [sessionMaxSeats, setSessionMaxSeats] = useState(25);

  // Formulaire Équipe Pédagogique (Formateurs)
  const [selectedInstructorId, setSelectedInstructorId] = useState(
    instructors[0]?.id || ""
  );
  const currentInstructor =
    instructors.find((i) => i.id === selectedInstructorId) || instructors[0];
  const [instName, setInstName] = useState(currentInstructor?.full_name || "");
  const [instTitle, setInstTitle] = useState(currentInstructor?.title || "");
  const [instQuals, setInstQuals] = useState(
    currentInstructor?.qualifications || ""
  );
  const [instBio, setInstBio] = useState(currentInstructor?.full_bio || "");
  const [instPhotoUrl, setInstPhotoUrl] = useState(
    currentInstructor?.photo_url || ""
  );
  const [instLinkedin, setInstLinkedin] = useState(
    currentInstructor?.linkedin_url || ""
  );
  const [instEmail, setInstEmail] = useState(currentInstructor?.email || "");

  function handleSelectInstructor(id: string) {
    setSelectedInstructorId(id);
    const found = instructors.find((i) => i.id === id);
    if (found) {
      setInstName(found.full_name);
      setInstTitle(found.title);
      setInstQuals(found.qualifications);
      setInstBio(found.full_bio);
      setInstPhotoUrl(found.photo_url || "");
      setInstLinkedin(found.linkedin_url || "");
      setInstEmail(found.email || "");
    }
  }

  // Formulaire CMS Site Public
  const [heroTitle, setHeroTitle] = useState(siteSettings.hero_title);
  const [heroSubtitle, setHeroSubtitle] = useState(siteSettings.hero_subtitle);
  const [instPres, setInstPres] = useState(
    siteSettings.institution_presentation
  );
  const [contactAddress, setContactAddress] = useState(
    siteSettings.contact_address
  );
  const [contactEmail, setContactEmail] = useState(siteSettings.contact_email);
  const [contactPhoneBf, setContactPhoneBf] = useState(
    siteSettings.contact_phone_bf
  );
  const [contactPhoneInt, setContactPhoneInt] = useState(
    siteSettings.contact_phone_int
  );

  // Formulaire Bibliothèque
  const [resTitle, setResTitle] = useState("");
  const [resDesc, setResDesc] = useState("");
  const [resCat, setResCat] = useState("Métrologie & Échantillonnage");
  const [resAccess, setResAccess] = useState<
    "public" | "authenticated" | "enrolled_course" | "admin_or_instructor"
  >("public");

  // Formulaire Webinaire
  const [webTitle, setWebTitle] = useState("");
  const [webDesc, setWebDesc] = useState("");
  const [webSpeaker, setWebSpeaker] = useState("Expert EHS LYNX AFRIK");
  const [webIsFree, setWebIsFree] = useState(true);
  const [webPrice, setWebPrice] = useState(0);
  const [webZoom, setWebZoom] = useState("https://zoom.us/j/lynxacademy");

  // Formulaire validation officielle OHTA
  const [ohtaUserId, setOhtaUserId] = useState(learners[0]?.id || "");
  const [ohtaCourseId, setOhtaCourseId] = useState(courses[1]?.id || "");
  const [ohtaCertRef, setOhtaCertRef] = useState("");

  async function postAdminAction(payload: Record<string, unknown>, msg: string) {
    setLoading(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Erreur d'administration.");
      setFeedback(msg);
      router.refresh();
    } catch (err) {
      setFeedback(
        err instanceof Error ? `Erreur : ${err.message}` : "Erreur inattendue."
      );
    } finally {
      setLoading(false);
    }
  }

  function loadCourseForEdit(c: Course) {
    setEditingCourseId(c.id);
    setCourseCode(c.code);
    setCourseTitle(c.title);
    setCourseSubtitle(c.subtitle);
    setCourseDesc(c.description);
    setCourseLevel(c.level);
    setCourseModality(c.modality);
    setCoursePrice(c.price_xof);
    setCourseIsFree(c.is_free);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* En-tête Back-office */}
      <div className="bg-gradient-to-r from-[#1e0b45] via-[#4c1d95] to-emerald-950 rounded-3xl p-7 sm:p-9 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
            <ShieldCheck className="w-4 h-4" />
            Environnement d&apos;Administration — EHS LYNX AFRIK
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">
            Back-Office LYNX ACADEMY
          </h1>
          <p className="text-xs sm:text-sm text-violet-100">
            Pilotez le catalogue des 8 modules OHTA, les sessions, les
            apprenants, les paiements Orange Money et le mini-CMS sans toucher
            au code source.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <a
            href="/api/admin?export=learners_csv"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-white/10 hover:bg-white/20 text-white border border-white/20"
          >
            <FileSpreadsheet className="w-4 h-4 text-cyan-300" />
            Exporter Apprenants (CSV)
          </a>
          <a
            href="/api/admin?export=payments_csv"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-cyan-400 text-slate-950 hover:bg-cyan-300"
          >
            <Download className="w-4 h-4" />
            Exporter Paiements (CSV)
          </a>
        </div>
      </div>

      {feedback && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm font-bold text-emerald-950 flex items-center justify-between">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-700" />
            {feedback}
          </span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="text-xs underline"
          >
            Fermer
          </button>
        </div>
      )}

      {/* Barre de navigation administrative */}
      <div className="flex overflow-x-auto gap-2 pb-2 border-b border-slate-200">
        {[
          {
            id: "overview",
            label: "Vue d'ensemble",
            icon: <LayoutDashboard className="w-4 h-4" />,
          },
          {
            id: "courses",
            label: `Formations (${courses.length})`,
            icon: <GraduationCap className="w-4 h-4" />,
          },
          {
            id: "sessions",
            label: `Sessions (${sessions.length})`,
            icon: <Calendar className="w-4 h-4" />,
          },
          {
            id: "learners_ohta",
            label: "Apprenants & Certificats OHTA",
            icon: <Award className="w-4 h-4" />,
          },
          {
            id: "instructors",
            label: "Formateurs",
            icon: <Users className="w-4 h-4" />,
          },
          {
            id: "payments",
            label: `Paiements & Commandes (${payments.length})`,
            icon: <CreditCard className="w-4 h-4" />,
          },
          {
            id: "webinars_library",
            label: "Webinaires & Bibliothèque",
            icon: <BookOpen className="w-4 h-4" />,
          },
          {
            id: "cms_settings",
            label: "CMS Pages & Paramètres",
            icon: <Settings className="w-4 h-4" />,
          },
          {
            id: "audit",
            label: `Journal d'audit (${auditLogs.length})`,
            icon: <ShieldCheck className="w-4 h-4" />,
          },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSection(tab.id as AdminSection)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold shrink-0 transition cursor-pointer ${
              section === tab.id
                ? "bg-[#5b21b6] text-white shadow-sm"
                : "bg-white text-slate-700 border border-slate-200 hover:bg-violet-50"
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* 15.1 VUE D'ENSEMBLE */}
      {section === "overview" && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <span className="text-xs font-bold uppercase text-slate-400">
                Recettes encaissées et confirmées
              </span>
              <div className="text-2xl font-extrabold text-emerald-700 mt-1">
                {formatXOF(metrics.confirmedRevenueXof)}
              </div>
              <span className="text-[11px] text-slate-500">
                Exclut strictement les paiements en attente ou échoués
              </span>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <span className="text-xs font-bold uppercase text-slate-400">
                Inscriptions payantes confirmées
              </span>
              <div className="text-2xl font-extrabold text-[#4c1d95] mt-1">
                {metrics.confirmedPaidEnrollmentsCount}
              </div>
              <span className="text-[11px] text-slate-500">
                Paiements en attente : {metrics.pendingPaymentsCount}
              </span>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <span className="text-xs font-bold uppercase text-slate-400">
                Formations publiées / Sessions
              </span>
              <div className="text-2xl font-extrabold text-slate-900 mt-1">
                {metrics.activeCoursesCount} formations •{" "}
                {metrics.scheduledSessionsCount} sessions
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <span className="text-xs font-bold uppercase text-slate-400">
                Apprenants &amp; Progression moyenne
              </span>
              <div className="text-2xl font-extrabold text-cyan-700 mt-1">
                {metrics.totalLearners} inscrits ({metrics.averageProgressPercent}
                %)
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900">
              État du catalogue initial (8 modules OHTA et formations actives)
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-3 pr-4">Code</th>
                    <th className="py-3 pr-4">Intitulé officiel</th>
                    <th className="py-3 pr-4">Niveau</th>
                    <th className="py-3 pr-4">Tarif actuel</th>
                    <th className="py-3 pr-4">Statut</th>
                    <th className="py-3">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {courses.map((c) => (
                    <tr key={c.id}>
                      <td className="py-3 pr-4 font-extrabold text-[#5b21b6]">
                        {c.code}
                      </td>
                      <td className="py-3 pr-4 font-semibold text-slate-900">
                        {c.title}
                      </td>
                      <td className="py-3 pr-4">{c.level}</td>
                      <td className="py-3 pr-4 font-bold">
                        {formatXOF(c.price_xof, c.is_free)}
                      </td>
                      <td className="py-3 pr-4">
                        <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-emerald-50 text-emerald-800">
                          {c.status}
                        </span>
                      </td>
                      <td className="py-3">
                        <button
                          type="button"
                          onClick={() => {
                            loadCourseForEdit(c);
                            setSection("courses");
                          }}
                          className="text-xs font-bold text-[#5b21b6] hover:underline"
                        >
                          Modifier
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 15.2 CRÉATION & MODIFICATION D'UNE FORMATION */}
      {section === "courses" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <PlusCircle className="w-5 h-5 text-[#5b21b6]" />
              {editingCourseId
                ? `Modifier la formation ${courseCode}`
                : "Créer une nouvelle formation"}
            </h2>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                postAdminAction(
                  {
                    action: "upsert_course",
                    id: editingCourseId || undefined,
                    code: courseCode,
                    title: courseTitle,
                    subtitle: courseSubtitle,
                    description: courseDesc,
                    level: courseLevel,
                    modality: courseModality,
                    price_xof: coursePrice,
                    is_free: courseIsFree,
                  },
                  `Formation ${courseCode} enregistrée avec succès.`
                );
              }}
              className="space-y-3 text-xs sm:text-sm"
            >
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Code *
                  </label>
                  <input
                    required
                    type="text"
                    value={courseCode}
                    onChange={(e) => setCourseCode(e.target.value)}
                    placeholder="Ex: SST401"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Prix (FCFA / XOF) *
                  </label>
                  <input
                    required
                    type="number"
                    min={0}
                    value={coursePrice}
                    onChange={(e) => setCoursePrice(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Titre officiel *
                </label>
                <input
                  required
                  type="text"
                  value={courseTitle}
                  onChange={(e) => setCourseTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Résumé court *
                </label>
                <input
                  required
                  type="text"
                  value={courseSubtitle}
                  onChange={(e) => setCourseSubtitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Description détaillée *
                </label>
                <textarea
                  required
                  rows={3}
                  value={courseDesc}
                  onChange={(e) => setCourseDesc(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Niveau
                  </label>
                  <select
                    value={courseLevel}
                    onChange={(e) =>
                      setCourseLevel(
                        e.target.value as
                          | "Fondamental"
                          | "Intermédiaire"
                          | "Avancé"
                      )
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
                  >
                    <option value="Fondamental">Fondamental</option>
                    <option value="Intermédiaire">Intermédiaire</option>
                    <option value="Avancé">Avancé</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Modalité
                  </label>
                  <select
                    value={courseModality}
                    onChange={(e) =>
                      setCourseModality(
                        e.target.value as "Hybride" | "Présentiel" | "Distanciel"
                      )
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
                  >
                    <option value="Hybride">Hybride</option>
                    <option value="Présentiel">Présentiel</option>
                    <option value="Distanciel">Distanciel</option>
                  </select>
                </div>
              </div>

              <label className="flex items-center gap-2 font-semibold text-slate-700">
                <input
                  type="checkbox"
                  checked={courseIsFree}
                  onChange={(e) => setCourseIsFree(e.target.checked)}
                />
                Formation gratuite (0 FCFA)
              </label>

              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2.5 rounded-xl font-extrabold bg-[#5b21b6] text-white"
                >
                  {editingCourseId
                    ? "Enregistrer les modifications"
                    : "Publier la formation"}
                </button>
                {editingCourseId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingCourseId("");
                      setCourseCode("");
                      setCourseTitle("");
                      setCourseSubtitle("");
                      setCourseDesc("");
                    }}
                    className="px-4 py-2.5 rounded-xl font-bold border border-slate-300"
                  >
                    Nouveau
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900">
              Sélectionner un module existant à modifier
            </h2>
            <div className="space-y-2.5">
              {courses.map((c) => (
                <div
                  key={c.id}
                  className="p-4 rounded-2xl border border-slate-200 flex items-center justify-between gap-4"
                >
                  <div>
                    <span className="font-extrabold text-xs text-[#5b21b6] mr-2">
                      {c.code}
                    </span>
                    <span className="font-bold text-sm text-slate-900">
                      {c.title}
                    </span>
                    <div className="text-xs text-slate-500">
                      Tarif : {formatXOF(c.price_xof, c.is_free)} • {c.modality}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => loadCourseForEdit(c)}
                    className="px-3.5 py-2 rounded-xl text-xs font-bold bg-violet-50 text-[#5b21b6]"
                  >
                    Éditer
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 15.3 GESTION DES SESSIONS */}
      {section === "sessions" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900">
              Programmer une nouvelle session
            </h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                postAdminAction(
                  {
                    action: "create_session",
                    courseId: sessionCourseId,
                    label: sessionLabel,
                    startDate: sessionStartDate || undefined,
                    modality: sessionModality,
                    maxSeats: sessionMaxSeats,
                  },
                  "Nouvelle session programmée avec succès."
                );
              }}
              className="space-y-3 text-xs sm:text-sm"
            >
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Module associé *
                </label>
                <select
                  value={sessionCourseId}
                  onChange={(e) => setSessionCourseId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
                >
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.code} — {c.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Intitulé de la session *
                </label>
                <input
                  required
                  type="text"
                  value={sessionLabel}
                  onChange={(e) => setSessionLabel(e.target.value)}
                  placeholder="Ex: Session Ouagadougou — Cohorte 1"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Date de début
                  </label>
                  <input
                    type="date"
                    value={sessionStartDate}
                    onChange={(e) => setSessionStartDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Places max
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={sessionMaxSeats}
                    onChange={(e) => setSessionMaxSeats(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Modalité de la session
                </label>
                <select
                  value={sessionModality}
                  onChange={(e) =>
                    setSessionModality(
                      e.target.value as "Hybride" | "Présentiel" | "Distanciel"
                    )
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
                >
                  <option value="Hybride">Hybride</option>
                  <option value="Présentiel">Présentiel</option>
                  <option value="Distanciel">Distanciel</option>
                </select>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl font-extrabold bg-[#5b21b6] text-white"
              >
                Programmer la session
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900">
              Calendrier des sessions programmées ({sessions.length})
            </h2>
            {sessions.length === 0 ? (
              <p className="text-xs text-slate-500">
                Aucune session datée programmée (conformément à la règle
                d&apos;absence de calendrier fictif initial). Utilisez le
                formulaire ci-contre pour ouvrir vos sessions.
              </p>
            ) : (
              <div className="space-y-2.5">
                {sessions.map((s) => {
                  const c = courses.find((cr) => cr.id === s.course_id);
                  return (
                    <div
                      key={s.id}
                      className="p-4 rounded-2xl border border-slate-200 flex items-center justify-between text-xs"
                    >
                      <div>
                        <span className="font-extrabold text-[#5b21b6] mr-2">
                          {c?.code}
                        </span>
                        <span className="font-bold text-slate-900">
                          {s.label}
                        </span>
                        <div className="text-slate-500 mt-0.5">
                          {formatDateFR(s.start_date)} • {s.modality} • Places :{" "}
                          {s.seats_taken} / {s.max_seats || "Illimité"}
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-md font-bold bg-emerald-50 text-emerald-800">
                        {s.status}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 15.4 APPRENANTS & CERTIFICATS OFFICIELS OHTA */}
      {section === "learners_ohta" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900">
              Enregistrer un résultat et certificat officiel OHTA vérifié
            </h2>
            <p className="text-xs text-slate-500">
              Aucun certificat officiel OHTA n&apos;est généré automatiquement.
              Après réception du résultat officiel OHTA, enregistrez ici la
              référence vérifiée.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                postAdminAction(
                  {
                    action: "record_ohta_result",
                    userId: ohtaUserId,
                    courseId: ohtaCourseId,
                    examStatus: "passed",
                    officialCertRef: ohtaCertRef,
                  },
                  "Résultat et certificat officiel OHTA enregistrés."
                );
              }}
              className="space-y-3 text-xs sm:text-sm"
            >
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Apprenant
                </label>
                <select
                  value={ohtaUserId}
                  onChange={(e) => setOhtaUserId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
                >
                  {learners.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.first_name} {l.last_name} ({l.email})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Module OHTA
                </label>
                <select
                  value={ohtaCourseId}
                  onChange={(e) => setOhtaCourseId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
                >
                  {courses
                    .filter((c) => c.is_ohta_module)
                    .map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.code} — {c.title}
                      </option>
                    ))}
                </select>
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Référence officielle du certificat OHTA *
                </label>
                <input
                  required
                  type="text"
                  value={ohtaCertRef}
                  onChange={(e) => setOhtaCertRef(e.target.value)}
                  placeholder="Ex: OHTA-INT-2026-88412"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl font-extrabold bg-[#5b21b6] text-white"
              >
                Valider le résultat officiel OHTA
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900">
              Liste des apprenants et inscriptions ({learners.length})
            </h2>
            <div className="space-y-2.5">
              {learners.map((l) => {
                const userEnrolls = enrollments.filter(
                  (e) => e.user_id === l.id
                );
                return (
                  <div
                    key={l.id}
                    className="p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                  >
                    <div>
                      <div className="font-bold text-sm text-slate-900">
                        {l.first_name} {l.last_name}
                      </div>
                      <div className="text-slate-500">
                        {l.email} • {l.phone || "Sans tél."}
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-lg bg-violet-50 text-[#5b21b6] font-bold">
                      {userEnrolls.length} inscription(s)
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 15.5 ÉQUIPE PÉDAGOGIQUE / FORMATEURS */}
      {section === "instructors" && currentInstructor && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm max-w-3xl space-y-5">
          <h2 className="text-xl font-extrabold text-slate-900">
            Gestion de l&apos;Équipe Pédagogique ({instructors.length} formateurs)
          </h2>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Sélectionner un formateur à modifier :
            </label>
            <select
              value={currentInstructor.id}
              onChange={(e) => handleSelectInstructor(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-slate-50 font-semibold"
            >
              {instructors.map((inst) => (
                <option key={inst.id} value={inst.id}>
                  {inst.full_name} — {inst.title}
                </option>
              ))}
            </select>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              postAdminAction(
                {
                  action: "update_instructor",
                  instructorId: currentInstructor.id,
                  full_name: instName,
                  title: instTitle,
                  qualifications: instQuals,
                  short_bio: instBio,
                  full_bio: instBio,
                  photo_url: instPhotoUrl || undefined,
                  linkedin_url: instLinkedin || undefined,
                  email: instEmail || undefined,
                },
                `Fiche de ${instName} mise à jour avec succès.`
              );
            }}
            className="space-y-4 text-xs sm:text-sm"
          >
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Nom et Prénoms réels du formateur *
              </label>
              <input
                required
                type="text"
                value={instName}
                onChange={(e) => setInstName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Fonction / Titre professionnel *
              </label>
              <input
                required
                type="text"
                value={instTitle}
                onChange={(e) => setInstTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Qualifications réellement déclarées *
              </label>
              <input
                required
                type="text"
                value={instQuals}
                onChange={(e) => setInstQuals(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Biographie &amp; Présentation professionnelle *
              </label>
              <textarea
                required
                rows={4}
                value={instBio}
                onChange={(e) => setInstBio(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  URL Photo de profil
                </label>
                <input
                  type="text"
                  value={instPhotoUrl}
                  onChange={(e) => setInstPhotoUrl(e.target.value)}
                  placeholder="/images/photo.png"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Lien LinkedIn
                </label>
                <input
                  type="url"
                  value={instLinkedin}
                  onChange={(e) => setInstLinkedin(e.target.value)}
                  placeholder="https://linkedin.com/in/..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  E-mail de contact
                </label>
                <input
                  type="text"
                  value={instEmail}
                  onChange={(e) => setInstEmail(e.target.value)}
                  placeholder="info@ehslynx.com"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 rounded-xl font-extrabold bg-[#5b21b6] text-white"
            >
              Enregistrer la fiche formateur
            </button>
          </form>

          <div className="pt-8 border-t border-slate-200 space-y-4">
            <h3 className="text-lg font-extrabold text-slate-900">
              Candidatures pour rejoindre l&apos;équipe pédagogique (
              {instructorApplications.length})
            </h3>
            {instructorApplications.length === 0 ? (
              <p className="text-xs text-slate-500">
                Aucune candidature reçue pour le moment via le formulaire
                public (/rejoindre-equipe-pedagogique).
              </p>
            ) : (
              <div className="space-y-3">
                {instructorApplications.map((app) => (
                  <div
                    key={app.id}
                    className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-2 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="font-mono font-bold text-[#5b21b6] mr-2">
                          {app.reference}
                        </span>
                        <strong className="text-sm text-slate-900">
                          {app.first_name} {app.last_name}
                        </strong>
                        <span className="text-slate-500 ml-2">
                          ({app.email} • {app.phone} • {app.country})
                        </span>
                      </div>
                      <span
                        className={`px-2.5 py-0.5 rounded-md font-bold ${
                          app.status === "approved"
                            ? "bg-emerald-100 text-emerald-800"
                            : app.status === "shortlisted"
                              ? "bg-cyan-100 text-cyan-900"
                              : app.status === "rejected"
                                ? "bg-red-100 text-red-800"
                                : "bg-amber-100 text-amber-900"
                        }`}
                      >
                        {app.status === "approved"
                          ? "Approuvé"
                          : app.status === "shortlisted"
                            ? "Présélectionné"
                            : app.status === "rejected"
                              ? "Non retenu"
                              : "En attente"}
                      </span>
                    </div>
                    <div className="text-slate-700">
                      <strong>Diplôme :</strong> {app.highest_degree} •{" "}
                      <strong>Expérience :</strong> {app.years_experience} ans
                      {app.certifications ? ` • Certif : ${app.certifications}` : ""}
                    </div>
                    <div className="text-slate-600">
                      <strong>Domaines :</strong>{" "}
                      {app.expertise_domains.join(", ")}
                    </div>
                    <p className="text-slate-700 bg-white p-2.5 rounded-xl border border-slate-200">
                      {app.motivation}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          postAdminAction(
                            {
                              action: "review_instructor_application",
                              applicationId: app.id,
                              status: "shortlisted",
                            },
                            `Candidature ${app.reference} présélectionnée.`
                          )
                        }
                        className="px-3 py-1.5 rounded-lg font-bold bg-cyan-700 text-white"
                      >
                        Présélectionner
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          postAdminAction(
                            {
                              action: "review_instructor_application",
                              applicationId: app.id,
                              status: "approved",
                            },
                            `Candidature ${app.reference} approuvée.`
                          )
                        }
                        className="px-3 py-1.5 rounded-lg font-bold bg-emerald-700 text-white"
                      >
                        Approuver
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          postAdminAction(
                            {
                              action: "review_instructor_application",
                              applicationId: app.id,
                              status: "rejected",
                            },
                            `Candidature ${app.reference} classée sans suite.`
                          )
                        }
                        className="px-3 py-1.5 rounded-lg font-bold border border-red-200 text-red-700 bg-white"
                      >
                        Refuser
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 15.6 PAIEMENTS & RÉCONCILIATION */}
      {section === "payments" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
          <h2 className="text-xl font-extrabold text-slate-900">
            Suivi et réconciliation des transactions Orange Money
          </h2>
          {payments.length === 0 ? (
            <p className="text-xs text-slate-500">
              Aucune transaction enregistrée.
            </p>
          ) : (
            <div className="space-y-3">
              {payments.map((p) => (
                <div
                  key={p.id}
                  className="p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs"
                >
                  <div>
                    <div className="font-mono font-bold text-slate-900">
                      {p.transaction_ref} ({formatXOF(p.amount_xof)})
                    </div>
                    <div className="text-slate-500">
                      Statut : <strong>{p.status}</strong> • Mode :{" "}
                      {p.provider_mode} • Tél : {p.payer_phone}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {p.reconciled_at ? (
                      <span className="px-3 py-1 rounded-lg bg-emerald-50 text-emerald-800 font-bold">
                        Réconcilié le {formatDateFR(p.reconciled_at)}
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          postAdminAction(
                            { action: "reconcile_payment", paymentId: p.id },
                            `Transaction ${p.transaction_ref} marquée comme réconciliée.`
                          )
                        }
                        className="px-3.5 py-2 rounded-xl font-bold bg-[#5b21b6] text-white"
                      >
                        Marquer réconcilié
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 15.5 & 15.6 WEBINAIRES & BIBLIOTHÈQUE */}
      {section === "webinars_library" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <Video className="w-5 h-5 text-[#5b21b6]" />
              Publier un nouveau webinaire ({webinars.length})
            </h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                postAdminAction(
                  {
                    action: "create_webinar",
                    title: webTitle,
                    description: webDesc,
                    topic: "Hygiène Industrielle & Environnementale",
                    speaker_name: webSpeaker,
                    speaker_title: "Expert EHS LYNX AFRIK",
                    is_free: webIsFree,
                    price_xof: webPrice,
                    zoom_meeting_url: webZoom,
                  },
                  "Webinaire publié avec succès."
                );
              }}
              className="space-y-3 text-xs sm:text-sm"
            >
              <input
                required
                type="text"
                placeholder="Titre du webinaire *"
                value={webTitle}
                onChange={(e) => setWebTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300"
              />
              <textarea
                required
                rows={2}
                placeholder="Description *"
                value={webDesc}
                onChange={(e) => setWebDesc(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300"
              />
              <input
                required
                type="text"
                placeholder="Nom de l'intervenant *"
                value={webSpeaker}
                onChange={(e) => setWebSpeaker(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300"
              />
              <input
                required
                type="url"
                placeholder="Lien Zoom protégé *"
                value={webZoom}
                onChange={(e) => setWebZoom(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300"
              />
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 font-bold">
                  <input
                    type="checkbox"
                    checked={webIsFree}
                    onChange={(e) => setWebIsFree(e.target.checked)}
                  />
                  Gratuit
                </label>
                {!webIsFree && (
                  <input
                    type="number"
                    value={webPrice}
                    onChange={(e) => setWebPrice(Number(e.target.value))}
                    placeholder="Tarif FCFA"
                    className="px-3 py-1.5 rounded-xl border border-slate-300 w-36"
                  />
                )}
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 rounded-xl font-extrabold bg-[#5b21b6] text-white"
              >
                Créer le webinaire
              </button>
            </form>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-cyan-600" />
              Ajouter une ressource à la Bibliothèque ({libraryResources.length})
            </h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                postAdminAction(
                  {
                    action: "create_library_resource",
                    title: resTitle,
                    description: resDesc,
                    category: resCat,
                    resource_type: "Document PDF",
                    author_or_organization: "EHS LYNX AFRIK",
                    access_level: resAccess,
                    file_or_link_url: "/api/library/custom",
                    usage_rights: "EHS LYNX AFRIK",
                  },
                  "Ressource documentaire ajoutée à la bibliothèque."
                );
              }}
              className="space-y-3 text-xs sm:text-sm"
            >
              <input
                required
                type="text"
                placeholder="Titre de la ressource *"
                value={resTitle}
                onChange={(e) => setResTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300"
              />
              <textarea
                required
                rows={2}
                placeholder="Description *"
                value={resDesc}
                onChange={(e) => setResDesc(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300"
              />
              <input
                required
                type="text"
                placeholder="Catégorie *"
                value={resCat}
                onChange={(e) => setResCat(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300"
              />
              <select
                value={resAccess}
                onChange={(e) =>
                  setResAccess(
                    e.target.value as
                      | "public"
                      | "authenticated"
                      | "enrolled_course"
                      | "admin_or_instructor"
                  )
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
              >
                <option value="public">1. Public (sans compte)</option>
                <option value="authenticated">2. Compte gratuit requis</option>
                <option value="enrolled_course">
                  3. Réservé aux inscrits d&apos;une formation
                </option>
                <option value="admin_or_instructor">
                  5. Réservé Formateurs / Administration
                </option>
              </select>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 rounded-xl font-extrabold bg-cyan-700 text-white"
              >
                Publier dans la bibliothèque
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 15.7 MINI CMS DU SITE PUBLIC */}
      {section === "cms_settings" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm max-w-3xl space-y-5">
          <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <Newspaper className="w-5 h-5 text-[#5b21b6]" />
            Mini-CMS : Textes d&apos;accueil, Présentation EHS LYNX AFRIK &amp;
            Coordonnées ({newsPosts.length} actualités)
          </h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              postAdminAction(
                {
                  action: "update_site_settings",
                  hero_title: heroTitle,
                  hero_subtitle: heroSubtitle,
                  institution_presentation: instPres,
                  contact_address: contactAddress,
                  contact_email: contactEmail,
                  contact_phone_bf: contactPhoneBf,
                  contact_phone_int: contactPhoneInt,
                },
                "Contenus éditoriaux et coordonnées du site public mis à jour."
              );
            }}
            className="space-y-4 text-xs sm:text-sm"
          >
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Titre principal (Hero Page d&apos;accueil)
              </label>
              <input
                type="text"
                value={heroTitle}
                onChange={(e) => setHeroTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Sous-titre d&apos;accueil
              </label>
              <textarea
                rows={2}
                value={heroSubtitle}
                onChange={(e) => setHeroSubtitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Présentation institutionnelle EHS LYNX AFRIK
              </label>
              <textarea
                rows={3}
                value={instPres}
                onChange={(e) => setInstPres(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Adresse postale
                </label>
                <input
                  type="text"
                  value={contactAddress}
                  onChange={(e) => setContactAddress(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  E-mail de contact
                </label>
                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Téléphone Burkina Faso
                </label>
                <input
                  type="text"
                  value={contactPhoneBf}
                  onChange={(e) => setContactPhoneBf(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Téléphone International
                </label>
                <input
                  type="text"
                  value={contactPhoneInt}
                  onChange={(e) => setContactPhoneInt(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 rounded-xl font-extrabold bg-[#5b21b6] text-white"
            >
              Mettre à jour le site public
            </button>
          </form>
        </div>
      )}

      {/* JOURNAL D'AUDIT */}
      {section === "audit" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-xl font-extrabold text-slate-900">
            Journal d&apos;audit et traçabilité des opérations sensibles
          </h2>
          <div className="space-y-2.5">
            {auditLogs.slice(0, 30).map((log) => (
              <div
                key={log.id}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
              >
                <div>
                  <span className="font-mono font-bold text-[#5b21b6] mr-2">
                    [{log.action}]
                  </span>
                  <span className="font-semibold text-slate-800">
                    Entité : {log.entity_type}
                  </span>
                  <span className="text-slate-500 ml-2">
                    par {log.actor_email || "Système"} ({log.actor_role || "system"})
                  </span>
                </div>
                <span className="text-slate-400">
                  {formatDateFR(log.created_at, true)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
