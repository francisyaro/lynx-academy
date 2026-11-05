import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileCheck,
  Globe,
  HelpCircle,
  Layers,
  Lock,
  PlayCircle,
  ShieldAlert,
  Users,
  Wallet,
} from "lucide-react";
import { getCurrentUser } from "@/lib/auth/session";
import { getDb } from "@/lib/db/store";
import { getCourseBySlugOrId } from "@/lib/services/platform";
import { CourseEnrollmentWidget } from "@/components/courses/CourseEnrollmentWidget";
import { CourseCard } from "@/components/courses/CourseCard";

interface CourseDetailPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ enroll?: string }>;
}

export default async function CourseDetailPage({
  params,
  searchParams,
}: CourseDetailPageProps) {
  const { slug } = await params;
  const query = await searchParams;
  const data = getCourseBySlugOrId(slug);
  if (!data) {
    notFound();
  }

  const { course, instructor, sessions, chaptersOutline, relatedCourses } = data;
  const user = await getCurrentUser();
  const db = getDb();

  const existingEnrollment = user
    ? db.enrollments.find(
        (e) => e.user_id === user.id && e.course_id === course.id
      )
    : undefined;

  return (
    <div className="pb-24">
      {/* 7.1 EN-TÊTE DE FORMATION */}
      <section className="bg-gradient-to-br from-[#1e0b45] via-[#4c1d95] to-[#0f172a] text-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Fil d'Ariane */}
          <nav
            aria-label="Fil d'Ariane"
            className="flex flex-wrap items-center gap-2 text-xs text-violet-200"
          >
            <Link href="/" className="hover:text-cyan-300">
              Accueil
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-violet-400" />
            <Link href="/formations" className="hover:text-cyan-300">
              Formations
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-violet-400" />
            <span className="text-cyan-300 font-semibold">{course.code}</span>
          </nav>

          <div className="max-w-4xl space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3.5 py-1 rounded-lg text-xs font-extrabold uppercase tracking-wider bg-cyan-400 text-slate-950">
                {course.code}
              </span>
              <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-white/15 text-white">
                {course.category_name}
              </span>
              <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-emerald-500/20 text-emerald-200 border border-emerald-400/30">
                Niveau {course.level}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              {course.title}
            </h1>

            <p className="text-base sm:text-lg text-violet-100 leading-relaxed">
              {course.subtitle}
            </p>

            {/* Méta-informations vérifiées */}
            <div className="pt-3 flex flex-wrap items-center gap-6 text-xs sm:text-sm text-violet-100">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                <span>
                  Modalité : <strong>{course.modality}</strong>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-cyan-400" />
                <span>
                  Langue : <strong>{course.language}</strong>
                </span>
              </div>
              {course.duration_label && (
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  <span>
                    Durée : <strong>{course.duration_label}</strong>
                  </span>
                </div>
              )}
            </div>

            {/* Bandeau d'information de certification vérifiée */}
            <div className="mt-4 p-4 rounded-2xl bg-white/10 border border-cyan-400/30 text-xs sm:text-sm text-violet-100 flex items-start gap-3">
              <Award className="w-5 h-5 text-cyan-300 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white">
                  Statut &amp; Certification vérifiée :{" "}
                </strong>
                {course.certification_info}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORPS DE LA PAGE : COLONNE PRINCIPALE (8) + CARTE D'INSCRIPTION STICKY (4) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Colonne de gauche : Contenu structuré (Sections 7.3 à 7.11) */}
          <div className="lg:col-span-8 space-y-10">
            {/* 7.3 À PROPOS DE LA FORMATION */}
            <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center gap-2.5">
                <BookOpen className="w-6 h-6 text-[#5b21b6]" />À propos de cette
                formation
              </h2>
              <p className="text-slate-700 leading-relaxed text-sm sm:text-base whitespace-pre-line">
                {course.description}
              </p>
            </section>

            {/* 7.4 CE QUE VOUS APPRENDREZ */}
            <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center gap-2.5">
                <CheckCircle2 className="w-6 h-6 text-emerald-700" />
                Ce que vous apprendrez (Compétences &amp; Objectifs)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {course.learning_objectives.map((obj, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-violet-50/50 border border-violet-100 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#5b21b6] shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-slate-800">
                      {obj}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* 7.5 À QUI S'ADRESSE CETTE FORMATION & 7.6 PRÉREQUIS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <section className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
                <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                  <Users className="w-5 h-5 text-[#5b21b6]" />À qui s&apos;adresse
                  cette formation ?
                </h2>
                <ul className="space-y-2.5 text-sm text-slate-700">
                  {course.target_audience.map((aud, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-2 shrink-0" />
                      <span>{aud}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
                <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-emerald-700" />
                  Prérequis vérifiés
                </h2>
                {course.prerequisites.length > 0 ? (
                  <ul className="space-y-2.5 text-sm text-slate-700">
                    {course.prerequisites.map((req, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-2 shrink-0" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-slate-600">
                    Aucun prérequis formel n&apos;est défini pour ce module.
                  </p>
                )}
              </section>
            </div>

            {/* 7.7 PROGRAMME PÉDAGOGIQUE (EN ACCORDÉON) */}
            <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Programme pédagogique détaillé
                </h2>
                <span className="text-xs font-semibold text-slate-500">
                  {chaptersOutline.length} chapitres structurés • Contenus
                  protégés dans le LMS
                </span>
              </div>

              <div className="space-y-4">
                {chaptersOutline.map((chapter, idx) => (
                  <details
                    key={chapter.id}
                    open={idx === 0}
                    className="group rounded-2xl border border-slate-200 bg-slate-50/60 overflow-hidden"
                  >
                    <summary className="cursor-pointer list-none p-5 flex items-center justify-between gap-4 bg-white hover:bg-violet-50/40 transition">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-[#5b21b6]">
                          Section {chapter.position} • Durée indicative :{" "}
                          {chapter.estimated_duration}
                        </span>
                        <h3 className="text-base font-bold text-slate-900 mt-0.5">
                          {chapter.title}
                        </h3>
                      </div>
                      <span className="text-xs font-bold px-3 py-1 rounded-lg bg-slate-100 text-slate-700">
                        {chapter.lessons.length} leçons
                      </span>
                    </summary>

                    <div className="p-5 border-t border-slate-200 space-y-4">
                      <p className="text-xs sm:text-sm text-slate-600">
                        {chapter.description}
                      </p>

                      <div className="space-y-2">
                        {chapter.lessons.map((lesson) => (
                          <div
                            key={lesson.id}
                            className="p-3.5 rounded-xl bg-white border border-slate-200/80 flex items-center justify-between gap-3"
                          >
                            <div className="flex items-start gap-3">
                              {lesson.is_preview ? (
                                <PlayCircle className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" />
                              ) : (
                                <Lock className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                              )}
                              <div>
                                <div className="text-sm font-semibold text-slate-900">
                                  {lesson.title}
                                </div>
                                <div className="text-xs text-slate-500">
                                  {lesson.summary}
                                </div>
                              </div>
                            </div>
                            <span className="text-xs font-semibold text-slate-500 shrink-0">
                              {lesson.duration_minutes} min
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </details>
                ))}
              </div>
            </section>

            {/* 7.8 FORMATEUR */}
            {instructor && (
              <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Votre formateur référent
                </h2>
                <div className="flex flex-col sm:flex-row items-start gap-6">
                  <div className="w-28 h-28 rounded-full bg-violet-50 border-2 border-violet-300 shadow-md overflow-hidden flex items-center justify-center shrink-0">
                    <img
                      src={
                        instructor.photo_url ||
                        "/images/dionibe-some.png"
                      }
                      alt={instructor.full_name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-extrabold text-[#4c1d95]">
                      {instructor.full_name}
                    </h3>
                    <p className="text-sm font-bold text-emerald-800">
                      {instructor.title}
                    </p>
                    <p className="text-xs font-medium text-slate-600 bg-violet-50/70 px-3 py-1.5 rounded-xl border border-violet-100">
                      <strong>Qualifications &amp; Accréditations :</strong>{" "}
                      {instructor.qualifications}
                    </p>
                    <p className="text-sm text-slate-700 leading-relaxed pt-1">
                      {instructor.full_bio}
                    </p>
                    <div className="pt-2 flex flex-wrap gap-2">
                      {instructor.expertise_areas.map((area, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* 7.9 MODALITÉS D'ÉVALUATION & 7.10 FINANCEMENT */}
            <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                <FileCheck className="w-6 h-6 text-[#5b21b6]" />
                Modalités d&apos;évaluation et de certification
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                  <span className="text-xs font-bold uppercase text-[#5b21b6]">
                    Type d&apos;évaluation
                  </span>
                  <p className="text-slate-700">
                    {course.evaluation_modalities.evaluation_type}
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                  <span className="text-xs font-bold uppercase text-[#5b21b6]">
                    Conditions de réussite
                  </span>
                  <p className="text-slate-700">
                    {course.evaluation_modalities.passing_criteria}
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                  <span className="text-xs font-bold uppercase text-[#5b21b6]">
                    Nature du certificat
                  </span>
                  <p className="text-slate-700">
                    {course.evaluation_modalities.certificate_nature}
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                  <span className="text-xs font-bold uppercase text-[#5b21b6]">
                    Procédure d&apos;obtention
                  </span>
                  <p className="text-slate-700">
                    {course.evaluation_modalities.certificate_procedure}
                  </p>
                </div>
              </div>

              {course.financing_info && (
                <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex items-start gap-3 text-sm text-emerald-950">
                  <Wallet className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <strong>Modalités de prise en charge : </strong>
                    {course.financing_info}
                  </div>
                </div>
              )}
            </section>

            {/* 7.11 QUESTIONS FRÉQUENTES (FAQ) */}
            {course.faq.length > 0 && (
              <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                  <HelpCircle className="w-6 h-6 text-[#5b21b6]" />
                  Questions fréquentes (FAQ)
                </h2>
                <div className="space-y-3">
                  {course.faq.map((item, idx) => (
                    <details
                      key={idx}
                      className="rounded-2xl border border-slate-200 p-4 bg-slate-50/50"
                    >
                      <summary className="cursor-pointer font-bold text-sm text-slate-900">
                        {item.question}
                      </summary>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        {item.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Colonne de droite (4) : 7.2 CARTE D'INSCRIPTION STICKY */}
          <div className="lg:col-span-4">
            <CourseEnrollmentWidget
              course={course}
              sessions={sessions}
              user={user}
              existingEnrollment={existingEnrollment}
              autoOpenEnroll={query.enroll === "1"}
            />
          </div>
        </div>

        {/* 7.12 FORMATIONS ASSOCIÉES */}
        {relatedCourses.length > 0 && (
          <section className="mt-16 pt-12 border-t border-slate-200 space-y-6">
            <h2 className="text-2xl font-extrabold text-slate-900">
              Formations connexes dans la filière {course.category_name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedCourses.map((rc) => (
                <CourseCard key={rc.id} course={rc} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
