import React from "react";
import Link from "next/link";
import { ArrowRight, Award, Filter, GraduationCap, Search } from "lucide-react";
import { getDb } from "@/lib/db/store";
import { getPublicCourses } from "@/lib/services/platform";
import { CourseCard } from "@/components/courses/CourseCard";

interface FormationsPageProps {
  searchParams: Promise<{
    q?: string;
    level?: string;
    modality?: string;
  }>;
}

export default async function FormationsPage({
  searchParams,
}: FormationsPageProps) {
  const params = await searchParams;
  const db = getDb();
  const courses = getPublicCourses({
    search: params.q,
    level: params.level,
    modality: params.modality,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* En-tête du catalogue */}
      <div className="bg-gradient-to-r from-[#2e1065] via-[#4c1d95] to-[#1e3a8a] rounded-3xl p-8 sm:p-10 text-white space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-cyan-300 text-xs font-bold">
          <Award className="w-4 h-4" />
          Catalogue officiel EHS LYNX AFRIK — LYNX ACADEMY
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold">
          Catalogue des Formations Professionnelles
        </h1>
        <p className="text-violet-100 max-w-3xl text-sm sm:text-base">
          Consultez les huit (8) modules officiels du programme iCertOHTA en
          hygiène industrielle (<strong>250 000 FCFA</strong> pour OHTA201 et{" "}
          <strong>350 000 FCFA</strong> pour les modules intermédiaires OHTA501 à
          OHTA507) ainsi que nos formations et Master Classes en hygiène
          industrielle et hygiène environnementale.
        </p>
      </div>

      {/* Barre de recherche et filtres accessibles */}
      <form
        method="GET"
        action="/formations"
        className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-4 items-end"
      >
        <div className="md:col-span-5">
          <label
            htmlFor="search-q"
            className="block text-xs font-bold text-slate-700 mb-1.5"
          >
            Rechercher par code (ex. OHTA501) ou mot-clé
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              id="search-q"
              name="q"
              type="text"
              defaultValue={params.q || ""}
              placeholder="Ex: OHTA501, métrologie, bruit, ergonomie, amiante..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#5b21b6]"
            />
          </div>
        </div>

        <div className="md:col-span-3">
          <label
            htmlFor="filter-level"
            className="block text-xs font-bold text-slate-700 mb-1.5"
          >
            Niveau pédagogique
          </label>
          <select
            id="filter-level"
            name="level"
            defaultValue={params.level || "all"}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
          >
            <option value="all">Tous les niveaux</option>
            <option value="Fondamental">Fondamental (OHTA201)</option>
            <option value="Intermédiaire">Intermédiaire (OHTA 501 à 507)</option>
            <option value="Avancé">Avancé</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor="filter-modality"
            className="block text-xs font-bold text-slate-700 mb-1.5"
          >
            Modalité
          </label>
          <select
            id="filter-modality"
            name="modality"
            defaultValue={params.modality || "all"}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
          >
            <option value="all">Toutes</option>
            <option value="Hybride">Hybride</option>
            <option value="Présentiel">Présentiel</option>
            <option value="Distanciel">Distanciel</option>
          </select>
        </div>

        <div className="md:col-span-2 flex gap-2">
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold bg-[#5b21b6] text-white hover:bg-[#4c1d95] transition"
          >
            <Filter className="w-4 h-4" />
            Filtrer
          </button>
        </div>
      </form>

      {/* Grille des formations */}
      {courses.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-4">
          <p className="text-slate-600 font-medium">
            Aucune formation ne correspond aux critères sélectionnés.
          </p>
          <Link
            href="/formations"
            className="inline-flex items-center px-4 py-2 rounded-xl text-sm font-bold bg-violet-50 text-[#5b21b6]"
          >
            Réinitialiser les filtres
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course) => {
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
      )}

      {/* Section LYNX ACADEMY MASTER CLASSES */}
      <section className="pt-8 border-t border-slate-200 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#5b21b6]">
              <GraduationCap className="w-4 h-4" />
              LYNX ACADEMY MASTER CLASSES
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900">
              Master Classes en Hygiène Industrielle &amp; Hygiène Environnementale
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-3xl">
              Sessions en présentiel (inter-entreprises ou intra-entreprise sur
              vos sites), effectif minimum de 15 à 20 participants par cohorte,
              forfaits de 10 ou 20 participants disponibles.
            </p>
          </div>
          <Link
            href="/master-classes"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold bg-[#5b21b6] text-white hover:bg-[#4c1d95] transition shrink-0 self-start md:self-auto"
          >
            Détails &amp; compétences
            <ArrowRight className="w-4 h-4 text-cyan-300" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <article className="bg-white rounded-3xl border-2 border-violet-200 p-6 sm:p-7 shadow-sm flex flex-col justify-between space-y-4">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-lg text-xs font-extrabold bg-[#5b21b6] text-white">
                  MASTER CLASS 1
                </span>
                <span className="text-xs font-semibold text-[#5b21b6]">
                  1 semaine • Théorie &amp; Pratique
                </span>
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">
                Les fondamentaux de l&apos;hygiène industrielle : Théorie et
                pratiques
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Maîtrise des principes fondamentaux de l&apos;hygiène
                industrielle, lecture des VLEP, utilisation des TLV et BEI de
                l&apos;ACGIH, et évaluation des expositions aux agents chimiques
                et physiques.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <Link
                href="/master-classes"
                className="font-bold text-[#5b21b6] hover:underline"
              >
                Voir le programme complet →
              </Link>
              <Link
                href="/contact"
                className="px-4 py-2 rounded-xl font-bold bg-violet-50 text-[#5b21b6] hover:bg-violet-100"
              >
                Demander un devis
              </Link>
            </div>
          </article>

          <article className="bg-white rounded-3xl border-2 border-cyan-200 p-6 sm:p-7 shadow-sm flex flex-col justify-between space-y-4">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-lg text-xs font-extrabold bg-cyan-700 text-white">
                  MASTER CLASS 2
                </span>
                <span className="text-xs font-semibold text-cyan-900">
                  Stratégie &amp; Pilotage (Modèle AIHA)
                </span>
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">
                Stratégie d&apos;élaboration, de mise en œuvre et de
                suivi-évaluation d&apos;un programme d&apos;hygiène industrielle
                en entreprise
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Conception, déploiement et amélioration continue d&apos;un
                programme d&apos;hygiène industrielle conforme aux normes
                internationales et au modèle d&apos;évaluation de l&apos;AIHA.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <Link
                href="/master-classes"
                className="font-bold text-cyan-800 hover:underline"
              >
                Voir le programme complet →
              </Link>
              <Link
                href="/contact"
                className="px-4 py-2 rounded-xl font-bold bg-cyan-50 text-cyan-900 hover:bg-cyan-100"
              >
                Forfait entreprise
              </Link>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
