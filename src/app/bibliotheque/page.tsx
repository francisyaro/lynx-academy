import React from "react";
import Link from "next/link";
import {
  BookOpen,
  Download,
  FileText,
  Lock,
  Search,
  ShieldCheck,
} from "lucide-react";
import { getCurrentUser } from "@/lib/auth/session";
import { getDb } from "@/lib/db/store";
import type { ResourceAccessLevel } from "@/types/database";

interface BibliothequePageProps {
  searchParams: Promise<{ q?: string; category?: string }>;
}

const ACCESS_LABELS: Record<
  ResourceAccessLevel,
  { label: string; color: string }
> = {
  public: {
    label: "1. Public (Accès libre)",
    color: "bg-emerald-50 text-emerald-800 border-emerald-200",
  },
  authenticated: {
    label: "2. Compte gratuit requis",
    color: "bg-cyan-50 text-cyan-800 border-cyan-200",
  },
  enrolled_course: {
    label: "3. Réservé aux inscrits d'une formation",
    color: "bg-violet-50 text-[#5b21b6] border-violet-200",
  },
  paid_resource: {
    label: "4. Accès payant spécifique",
    color: "bg-amber-50 text-amber-800 border-amber-200",
  },
  admin_or_instructor: {
    label: "5. Réservé Formateurs / Administration",
    color: "bg-slate-100 text-slate-800 border-slate-300",
  },
};

export default async function BibliothequePage({
  searchParams,
}: BibliothequePageProps) {
  const params = await searchParams;
  const user = await getCurrentUser();
  const db = getDb();

  const categories = Array.from(
    new Set(db.library_resources.map((r) => r.category))
  );

  const filtered = db.library_resources.filter((res) => {
    if (
      params.category &&
      params.category !== "all" &&
      res.category !== params.category
    ) {
      return false;
    }
    if (params.q) {
      const q = params.q.toLowerCase();
      const match =
        res.title.toLowerCase().includes(q) ||
        res.description.toLowerCase().includes(q) ||
        res.keywords.some((k) => k.toLowerCase().includes(q));
      if (!match) return false;
    }
    return true;
  });

  function canCurrentUserDownload(
    accessLevel: ResourceAccessLevel,
    requiredCourseId?: string
  ): boolean {
    if (accessLevel === "public") return true;
    if (!user) return false;
    if (user.role === "admin") return true;
    if (accessLevel === "authenticated") return true;
    if (accessLevel === "admin_or_instructor") {
      return user.role === "instructor";
    }
    if (accessLevel === "enrolled_course") {
      return db.enrollments.some(
        (e) =>
          e.user_id === user.id &&
          (e.status === "active" || e.status === "completed") &&
          (!requiredCourseId || e.course_id === requiredCourseId)
      );
    }
    return false;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="bg-gradient-to-r from-[#2e1065] via-[#4c1d95] to-[#1e3a8a] rounded-3xl p-8 sm:p-10 text-white space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-cyan-300 text-xs font-bold">
          <BookOpen className="w-4 h-4" />
          Centre de Ressources Documentaires — EHS LYNX AFRIK
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold">
          Bibliothèque Numérique en Hygiène Industrielle &amp; Environnementale
        </h1>
        <p className="text-violet-100 max-w-3xl text-sm sm:text-base">
          Accédez aux guides techniques, manuels, supports pédagogiques et
          publications sélectionnés par l&apos;équipe pédagogique de LYNX ACADEMY.
        </p>
      </div>

      {/* Recherche et filtre */}
      <form
        method="GET"
        action="/bibliotheque"
        className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-4 items-end"
      >
        <div className="md:col-span-6">
          <label
            htmlFor="lib-q"
            className="block text-xs font-bold text-slate-700 mb-1.5"
          >
            Rechercher un document, guide ou mot-clé
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              id="lib-q"
              name="q"
              type="text"
              defaultValue={params.q || ""}
              placeholder="Ex: OHTA501, GEH, échantillonnage, guide..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>
        </div>

        <div className="md:col-span-4">
          <label
            htmlFor="lib-cat"
            className="block text-xs font-bold text-slate-700 mb-1.5"
          >
            Catégorie documentaire
          </label>
          <select
            id="lib-cat"
            name="category"
            defaultValue={params.category || "all"}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
          >
            <option value="all">Toutes les catégories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <button
            type="submit"
            className="w-full py-2.5 px-4 rounded-xl text-sm font-bold bg-[#5b21b6] text-white hover:bg-[#4c1d95]"
          >
            Rechercher
          </button>
        </div>
      </form>

      {/* Grille des ressources */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((res) => {
          const badge = ACCESS_LABELS[res.access_level];
          const authorized = canCurrentUserDownload(
            res.access_level,
            res.required_course_id
          );

          return (
            <article
              key={res.id}
              className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-lg text-xs font-bold bg-slate-100 text-slate-800">
                    {res.resource_type} • {res.category}
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${badge.color}`}
                  >
                    {badge.label}
                  </span>
                </div>

                <h2 className="text-lg font-extrabold text-slate-900">
                  {res.title}
                </h2>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {res.description}
                </p>

                <div className="text-xs text-slate-500 space-y-1 pt-2 border-t border-slate-100">
                  <div>
                    <strong>Auteur / Organisme :</strong>{" "}
                    {res.author_or_organization}
                  </div>
                  <div>
                    <strong>Droits d&apos;utilisation :</strong>{" "}
                    {res.usage_rights}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  Accès contrôlé côté serveur
                </span>

                {authorized ? (
                  <a
                    href={`/api/library/${res.id}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-[#5b21b6] text-white hover:bg-[#4c1d95] transition"
                  >
                    <Download className="w-4 h-4 text-cyan-300" />
                    Consulter / Télécharger
                  </a>
                ) : !user ? (
                  <Link
                    href={`/connexion?returnTo=${encodeURIComponent(
                      "/bibliotheque"
                    )}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border border-violet-200 text-[#5b21b6] bg-violet-50"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    Se connecter pour accéder
                  </Link>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-slate-500">
                    <FileText className="w-3.5 h-3.5" />
                    Inscription à la formation requise
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
