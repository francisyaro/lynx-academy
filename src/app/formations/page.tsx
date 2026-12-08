import React from "react";
import Link from "next/link";
import { Award, Filter, Search } from "lucide-react";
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
          Catalogue des Formations Professionnelles &amp; Modules OHTA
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
    </div>
  );
}
