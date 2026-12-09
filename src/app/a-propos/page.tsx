import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, UserPlus } from "lucide-react";
import { getDb } from "@/lib/db/store";
import { JoinFacultyBanner } from "@/components/instructors/InstructorApplicationForm";

export default function AProposPage() {
  const db = getDb();
  const settings = db.site_settings;
  const instructors = db.instructors.filter((i) => i.is_active);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="bg-gradient-to-br from-[#1e0b45] via-[#4c1d95] to-[#0f172a] rounded-3xl p-8 sm:p-12 text-white space-y-4">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-cyan-300 text-xs font-bold">
          <ShieldCheck className="w-4 h-4" />
          {settings.motto || "Labor - Disciplina - Honestas"}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold max-w-4xl">
          LYNX ACADEMY — La plate-forme d&apos;excellence de formation et
          d&apos;information en hygiène industrielle et environnementale
        </h1>
      </div>

      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#5b21b6]">
              Experts &amp; Instructeurs Agréés
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Équipe Pédagogique LYNX ACADEMY
            </h2>
          </div>
          <Link
            href="/rejoindre-equipe-pedagogique"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold bg-[#5b21b6] text-white hover:bg-[#4c1d95] transition shrink-0 self-start sm:self-auto"
          >
            <UserPlus className="w-4 h-4 text-cyan-300" />
            Rejoindre l&apos;équipe pédagogique
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {instructors.map((inst) => (
            <article
              key={inst.id}
              className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-sm flex flex-col sm:flex-row items-center sm:items-start gap-6"
            >
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-violet-300 shadow-md shrink-0 bg-violet-50 flex items-center justify-center">
                {inst.photo_url ? (
                  <img
                    src={inst.photo_url}
                    alt={inst.full_name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-xl font-extrabold text-[#5b21b6]">
                    {inst.full_name
                      .replace(/^Dr\.\s*/i, "")
                      .split(" ")
                      .slice(0, 2)
                      .map((n) => n[0])
                      .join("")}
                  </span>
                )}
              </div>

              <div className="space-y-2 text-center sm:text-left flex-1">
                <h3 className="text-lg font-extrabold text-[#4c1d95]">
                  {inst.full_name}
                </h3>
                <p className="text-xs sm:text-sm font-bold text-emerald-800">
                  {inst.title}
                </p>
                <p className="text-xs text-slate-600">{inst.qualifications}</p>
                {inst.full_bio && (
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed pt-1">
                    {inst.full_bio}
                  </p>
                )}
                <div className="pt-2 flex flex-wrap items-center justify-center sm:justify-start gap-3 text-xs">
                  {inst.email && (
                    <span className="text-slate-600 font-medium">
                      {inst.email}
                    </span>
                  )}
                  {inst.linkedin_url && (
                    <a
                      href={inst.linkedin_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center px-2.5 py-1 rounded-lg bg-sky-50 text-sky-800 font-bold border border-sky-200 hover:bg-sky-100"
                    >
                      LinkedIn
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <JoinFacultyBanner />

      <div className="bg-white rounded-3xl border border-slate-200 p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-xl font-extrabold text-slate-900">
            Prêt à développer vos compétences ou former vos équipes ?
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            Explorez nos 8 modules OHTA ou contactez directement EHS LYNX AFRIK.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/formations"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold bg-[#5b21b6] text-white"
          >
            Voir les formations
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold border border-slate-300 text-slate-700"
          >
            Nous contacter
          </Link>
        </div>
      </div>
    </div>
  );
}
