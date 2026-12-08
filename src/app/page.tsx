import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  FileText,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  Video,
} from "lucide-react";
import { getDb } from "@/lib/db/store";
import { getPublicCourses } from "@/lib/services/platform";
import { CourseCard } from "@/components/courses/CourseCard";
import { formatDateFR, formatXOF } from "@/lib/utils/format";

export default function HomePage() {
  const db = getDb();
  const settings = db.site_settings;
  const featuredCourses = getPublicCourses().filter((c) => c.is_featured);
  const webinars = db.webinars.filter((w) => w.status === "published").slice(0, 2);
  const publicResources = db.library_resources
    .filter((r) => r.access_level === "public" || r.access_level === "authenticated")
    .slice(0, 3);
  const news = db.news_posts.filter((n) => n.is_published).slice(0, 2);

  return (
    <div className="space-y-20">
      {/* 5.1.1 SECTION HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1e0b45] via-[#4c1d95] to-[#0f172a] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-cyan-400/30 text-cyan-300 text-xs font-semibold">
                <Sparkles className="w-4 h-4" />
                <span>
                  {settings.motto || "Labor - Disciplina - Honestas"} • EHS LYNX AFRIK
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                {settings.hero_title}
              </h1>

              {settings.hero_subtitle && (
                <p className="text-base sm:text-lg text-violet-100/95 leading-relaxed max-w-2xl">
                  {settings.hero_subtitle}
                </p>
              )}

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/parcours-ohta"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition shadow-lg"
                >
                  Programme iCertOHTA
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/master-classes"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-white/10 border border-white/25 hover:bg-white/20 transition"
                >
                  <GraduationCap className="w-5 h-5 text-cyan-300" />
                  Master Classes
                </Link>
              </div>

              <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-violet-100">
                <div className="flex items-center gap-2 bg-white/5 px-3.5 py-2.5 rounded-xl border border-white/10">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>8 Modules du catalogue OHTA disponibles</span>
                </div>
                <div className="flex items-center gap-2 bg-white/5 px-3.5 py-2.5 rounded-xl border border-white/10">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Paiement Mobile Money (Orange Money BF)</span>
                </div>
                <div className="flex items-center gap-2 bg-white/5 px-3.5 py-2.5 rounded-xl border border-white/10">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Accès mobile-first 24h/24 &amp; 7j/7</span>
                </div>
              </div>
            </div>

            {/* Carte visuelle droite : Identité LYNX ACADEMY & Métrologie */}
            <div className="lg:col-span-5">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
                <div className="flex items-center justify-between gap-4 bg-white rounded-2xl p-4 text-slate-900">
                  <div className="flex items-center gap-3">
                    <img
                      src="/images/favicon-lynxacademy-grand.fw.png"
                      alt="Logo LYNX ACADEMY"
                      className="h-14 w-auto object-contain"
                    />
                    <div>
                      <div className="font-extrabold text-[#4c1d95] text-base">
                        LYNX ACADEMY
                      </div>
                      <div className="text-xs text-slate-600">
                        Hygiène Industrielle &amp; Environnementale
                      </div>
                    </div>
                  </div>
                  <img
                    src="/images/logo-ehslynxafrik-compact.png"
                    alt="Logo EHS LYNX AFRIK"
                    className="h-11 w-auto object-contain"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Link
                    href="/formations"
                    className="p-4 rounded-2xl bg-violet-950/60 border border-violet-700/50 hover:border-cyan-400 transition group"
                  >
                    <GraduationCap className="w-7 h-7 text-cyan-400 mb-2" />
                    <div className="font-bold text-sm text-white group-hover:text-cyan-300">
                      iCertOHTA
                    </div>
                    <p className="text-xs text-violet-200 mt-1">
                      6 modules requis + 1 recommandé (250k – 350k FCFA)
                    </p>
                  </Link>

                  <Link
                    href="/webinaires"
                    className="p-4 rounded-2xl bg-violet-950/60 border border-violet-700/50 hover:border-cyan-400 transition group"
                  >
                    <Video className="w-7 h-7 text-cyan-400 mb-2" />
                    <div className="font-bold text-sm text-white group-hover:text-cyan-300">
                      Webinaires
                    </div>
                    <p className="text-xs text-violet-200 mt-1">
                      Sessions en direct &amp; échanges experts
                    </p>
                  </Link>

                  <Link
                    href="/bibliotheque"
                    className="p-4 rounded-2xl bg-violet-950/60 border border-violet-700/50 hover:border-cyan-400 transition group"
                  >
                    <BookOpen className="w-7 h-7 text-cyan-400 mb-2" />
                    <div className="font-bold text-sm text-white group-hover:text-cyan-300">
                      Bibliothèque
                    </div>
                    <p className="text-xs text-violet-200 mt-1">
                      Guides techniques, manuels &amp; supports
                    </p>
                  </Link>

                  <Link
                    href="/master-classes"
                    className="p-4 rounded-2xl bg-violet-950/60 border border-violet-700/50 hover:border-cyan-400 transition group"
                  >
                    <Award className="w-7 h-7 text-cyan-400 mb-2" />
                    <div className="font-bold text-sm text-white group-hover:text-cyan-300">
                      Master Classes
                    </div>
                    <p className="text-xs text-violet-200 mt-1">
                      Cohortes présentiel inter / intra-entreprise
                    </p>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5.1.2 SECTION CATALOGUE DES FORMATIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[#5b21b6]">
            Catalogue officiel LYNX ACADEMY
          </span>
          <Link
            href="/formations"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#5b21b6] hover:text-[#4c1d95]"
          >
            Voir tout le catalogue ({featuredCourses.length})
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCourses.map((course) => {
            const nextSession = db.course_sessions.find(
              (s) => s.course_id === course.id && s.status === "open"
            );
            return (
              <CourseCard
                key={course.id}
                course={course}
                nextSession={nextSession}
              />
            );
          })}
        </div>
      </section>

      {/* 5.1.3 SECTION LYNX ACADEMY MASTER CLASSES */}
      <section className="bg-white border-y border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-100 text-[#5b21b6] text-xs font-bold">
                <GraduationCap className="w-4 h-4" />
                LYNX ACADEMY MASTER CLASSES
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Master Classes en Hygiène Industrielle &amp; Hygiène Environnementale
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Conçues pour les professionnels des spécialités connexes
                (ingénieurs QHSE, responsables environnement, cadres
                industriels) afin de renforcer leurs compétences en hygiène
                industrielle et déployer l&apos;approche pluridisciplinaire en
                entreprise.
              </p>
            </div>
            <Link
              href="/master-classes"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold bg-[#5b21b6] text-white hover:bg-[#4c1d95] transition shrink-0 self-start lg:self-auto"
            >
              Découvrir les Master Classes
              <ArrowRight className="w-4 h-4 text-cyan-300" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Master Class 1 */}
            <div className="rounded-2xl border-2 border-violet-200 bg-violet-50/40 p-6 sm:p-7 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-lg text-xs font-bold bg-[#5b21b6] text-white">
                    MASTER CLASS 1
                  </span>
                  <span className="text-xs font-semibold text-[#5b21b6]">
                    Présentiel • 1 semaine (Théorie &amp; Pratique)
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-slate-900">
                  Les fondamentaux de l&apos;hygiène industrielle : Théorie et
                  pratiques
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Maîtrisez les principes fondamentaux de l&apos;hygiène
                  industrielle, la lecture des VLEP, l&apos;utilisation des TLV
                  et BEI de l&apos;ACGIH, ainsi que l&apos;évaluation et la
                  maîtrise des expositions aux agents chimiques et physiques.
                </p>
              </div>
              <div className="pt-3 border-t border-violet-200/70 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-600">
                  Inter-entreprises ou Intra-entreprise (15–20 participants)
                </span>
                <Link
                  href="/master-classes"
                  className="font-bold text-[#5b21b6] hover:underline"
                >
                  Voir le programme →
                </Link>
              </div>
            </div>

            {/* Master Class 2 */}
            <div className="rounded-2xl border-2 border-cyan-200 bg-cyan-50/40 p-6 sm:p-7 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-lg text-xs font-bold bg-cyan-700 text-white">
                    MASTER CLASS 2
                  </span>
                  <span className="text-xs font-semibold text-cyan-900">
                    Présentiel • Stratégie &amp; Pilotage (Modèle AIHA)
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-slate-900">
                  Stratégie d&apos;élaboration, de mise en œuvre et de
                  suivi-évaluation d&apos;un programme d&apos;hygiène
                  industrielle en entreprise
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Concevez, déployez et pilotez un programme complet
                  d&apos;hygiène industrielle conforme aux normes internationales
                  et à la stratégie d&apos;évaluation des expositions de
                  l&apos;AIHA.
                </p>
              </div>
              <div className="pt-3 border-t border-cyan-200/70 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-600">
                  Forfaits entreprises de 10 ou 20 participants disponibles
                </span>
                <Link
                  href="/master-classes"
                  className="font-bold text-cyan-800 hover:underline"
                >
                  Voir le programme →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5.1.4 SECTION PROCHAINS WEBINAIRES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-700">
              Conférences en ligne &amp; ateliers
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Prochains webinaires professionnels
            </h2>
          </div>
          <Link
            href="/webinaires"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#5b21b6]"
          >
            Voir tous les webinaires
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {webinars.map((w) => (
            <div
              key={w.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-lg text-xs font-bold bg-violet-50 text-[#5b21b6]">
                    {w.topic}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-lg text-xs font-bold ${
                      w.is_free
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-800"
                    }`}
                  >
                    {formatXOF(w.price_xof, w.is_free)}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900">{w.title}</h3>
                <p className="text-sm text-slate-600">{w.description}</p>

                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#5b21b6]" />
                    <span>{formatDateFR(w.scheduled_at, true)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Video className="w-4 h-4 text-cyan-600" />
                    <span>
                      Intervenant : <strong>{w.speaker_name}</strong>
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-500">
                  {w.max_capacity
                    ? `Places : ${Math.max(0, w.max_capacity - w.seats_taken)} / ${w.max_capacity} disponibles`
                    : "Inscription ouverte"}
                </span>
                <Link
                  href="/webinaires"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-[#5b21b6] text-white hover:bg-[#4c1d95] transition"
                >
                  S&apos;inscrire au webinaire
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5.1.5 SECTION BIBLIOTHÈQUE NUMÉRIQUE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-[#2e1065] to-[#1e3a8a] text-white p-8 sm:p-12 shadow-xl space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                Centre de documentation technique
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                Explorez notre bibliothèque de ressources en hygiène
                industrielle et environnementale.
              </h2>
              <p className="text-sm text-violet-100">
                Guides méthodologiques, supports de cours OHTA, fiches
                techniques d&apos;échantillonnage et publications de prévention.
              </p>
            </div>
            <Link
              href="/bibliotheque"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold bg-cyan-400 text-slate-950 hover:bg-cyan-300 transition shrink-0"
            >
              Accéder à la bibliothèque
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {publicResources.map((res) => (
              <div
                key={res.id}
                className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-5 flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-cyan-300 font-semibold">
                    <span>{res.resource_type}</span>
                    <span>{res.category}</span>
                  </div>
                  <h3 className="font-bold text-white text-sm leading-snug">
                    {res.title}
                  </h3>
                  <p className="text-xs text-violet-200 line-clamp-2">
                    {res.description}
                  </p>
                </div>
                <Link
                  href="/bibliotheque"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-300 hover:underline pt-2"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Consulter la ressource
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5.1.6 SECTION INSTITUTIONNELLE EHS LYNX AFRIK & ACTUALITÉS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-7 shadow-sm flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo-ehslynxafrik-compact.png"
                alt="EHS LYNX AFRIK"
                className="h-14 w-auto object-contain"
              />
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  Organisme Fondateur
                </span>
                <h2 className="text-xl font-extrabold text-slate-900">
                  À propos d&apos;EHS LYNX AFRIK
                </h2>
              </div>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              {settings.institution_presentation}
            </p>
          </div>
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-emerald-800 font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>Expertise terrain &amp; formation professionnelle</span>
            </div>
            <Link
              href="/a-propos"
              className="text-sm font-bold text-[#5b21b6] hover:underline"
            >
              En savoir plus →
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-slate-900">
              Actualités &amp; Annonces Professionnelles
            </h2>
            <Link
              href="/actualites"
              className="text-sm font-bold text-[#5b21b6] hover:underline"
            >
              Toutes les actualités →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {news.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <span className="inline-block px-2.5 py-0.5 rounded-md text-xs font-bold bg-violet-50 text-[#5b21b6]">
                    {post.category}
                  </span>
                  <h3 className="font-bold text-slate-900 text-base leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
                <Link
                  href="/actualites"
                  className="text-xs font-bold text-[#5b21b6] hover:underline"
                >
                  Lire l&apos;article complet →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
