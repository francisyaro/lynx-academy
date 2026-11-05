import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  BookOpen,
  Calendar,
  GraduationCap,
  ShieldAlert,
  Users,
} from "lucide-react";
import { getCurrentUser } from "@/lib/auth/session";
import { getInstructorScopedData } from "@/lib/services/platform";
import { formatDateFR } from "@/lib/utils/format";

export default async function EspaceFormateurPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/connexion?returnTo=/espace-formateur");
  }

  if (user.role !== "instructor" && user.role !== "admin") {
    return (
      <div className="max-w-xl mx-auto px-4 py-16">
        <div className="bg-white rounded-3xl border border-red-200 p-8 text-center space-y-4">
          <ShieldAlert className="w-12 h-12 text-red-600 mx-auto" />
          <h1 className="text-xl font-extrabold text-slate-900">
            Accès restreint aux formateurs
          </h1>
          <p className="text-sm text-slate-600">
            Votre compte ne dispose pas des permissions Formateur.
          </p>
          <Link
            href="/espace-apprenant"
            className="inline-block px-5 py-2.5 rounded-xl text-xs font-bold bg-[#5b21b6] text-white"
          >
            Retour à mon espace apprenant
          </Link>
        </div>
      </div>
    );
  }

  const scoped = getInstructorScopedData(user.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="bg-gradient-to-r from-[#2e1065] via-[#4c1d95] to-cyan-900 rounded-3xl p-8 text-white space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-cyan-300">
          Espace Formateur Dédié — LYNX ACADEMY
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold">
          {scoped.instructor?.full_name || `${user.first_name} ${user.last_name}`}
        </h1>
        <p className="text-xs sm:text-sm text-violet-100">
          Périmètre pédagogique autorisé : {scoped.assignedCourses.length}{" "}
          modules attribués • {scoped.scopedLearners.length} inscriptions
          actives suivies
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Formations attribuées */}
        <section className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
          <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-[#5b21b6]" />
            Mes modules de formation attribués ({scoped.assignedCourses.length})
          </h2>
          <div className="space-y-3">
            {scoped.assignedCourses.map((c) => (
              <div
                key={c.id}
                className="p-4 rounded-2xl border border-slate-200 flex items-center justify-between gap-4"
              >
                <div>
                  <span className="px-2.5 py-0.5 rounded-md text-xs font-extrabold bg-violet-100 text-[#5b21b6] mr-2">
                    {c.code}
                  </span>
                  <span className="font-bold text-sm text-slate-900">
                    {c.title}
                  </span>
                  <p className="text-xs text-slate-500 mt-1">
                    Niveau : {c.level} • Modalité : {c.modality}
                  </p>
                </div>
                <Link
                  href={`/formations/${c.slug}`}
                  className="text-xs font-bold text-[#5b21b6] hover:underline shrink-0"
                >
                  Fiche publique →
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Sessions programmées & Suivi des apprenants */}
        <div className="lg:col-span-5 space-y-6">
          <section className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-cyan-600" />
              Mes prochaines sessions ({scoped.assignedSessions.length})
            </h2>
            {scoped.assignedSessions.length === 0 ? (
              <p className="text-xs text-slate-500">
                Aucune session datée programmée pour le moment.
              </p>
            ) : (
              <div className="space-y-2.5">
                {scoped.assignedSessions.map((s) => (
                  <div
                    key={s.id}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1"
                  >
                    <div className="font-bold text-slate-900">{s.label}</div>
                    <div className="text-slate-600">
                      {formatDateFR(s.start_date)} • {s.modality}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <Users className="w-5 h-5 text-emerald-700" />
              Progression des apprenants inscrits ({scoped.scopedLearners.length})
            </h2>
            {scoped.scopedLearners.length === 0 ? (
              <p className="text-xs text-slate-500">
                Aucun apprenant actif dans vos groupes pour le moment.
              </p>
            ) : (
              <div className="space-y-2.5">
                {scoped.scopedLearners.map((l) => (
                  <div
                    key={l.enrollmentId}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="font-bold text-slate-900">
                        {l.learnerName}
                      </div>
                      <div className="text-slate-500">
                        Module : <strong>{l.courseCode}</strong>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg font-extrabold bg-emerald-100 text-emerald-900">
                      {l.progressPercent}%
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="bg-violet-50 rounded-2xl border border-violet-200 p-4 text-xs text-slate-700 flex items-start gap-2.5">
            <BookOpen className="w-4 h-4 text-[#5b21b6] shrink-0 mt-0.5" />
            <span>
              Conformément à la politique de sécurité RBAC de LYNX ACADEMY, les
              paramètres financiers globaux et les secrets de paiement sont
              isolés et inaccessibles depuis l&apos;espace formateur.
            </span>
          </section>
        </div>
      </div>
    </div>
  );
}
