import React from "react";
import { Award, CheckCircle2, GraduationCap, ShieldCheck } from "lucide-react";
import { InstructorApplicationForm } from "@/components/instructors/InstructorApplicationForm";

export const metadata = {
  title: "Rejoindre l'équipe pédagogique — LYNX ACADEMY",
  description:
    "Soumettez votre candidature auprès de la Direction Académique de LYNX ACADEMY (EHS LYNX AFRIK) pour devenir instructeur ou conférencier en hygiène industrielle et environnementale.",
};

export default function RejoindreEquipePedagogiquePage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* En-tête Direction Académique */}
      <section className="bg-gradient-to-br from-[#1e0b45] via-[#4c1d95] to-[#0f172a] rounded-3xl p-8 sm:p-11 text-white space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-cyan-300 text-xs font-bold">
          <GraduationCap className="w-4 h-4" />
          Direction Académique • Labor - Disciplina - Honestas
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight">
          Rejoindre l&apos;Équipe Pédagogique de LYNX ACADEMY
        </h1>
        <p className="text-violet-100 text-sm sm:text-base max-w-3xl leading-relaxed">
          LYNX ACADEMY (EHS LYNX AFRIK) fédère des experts reconnus en{" "}
          <strong>hygiène industrielle</strong> et en{" "}
          <strong>hygiène environnementale</strong>. Si vous souhaitez animer
          des modules iCertOHTA, des Master Classes, des webinaires techniques ou
          contribuer à nos ressources documentaires, déposez votre dossier
          ci-dessous.
        </p>
      </section>

      {/* Piliers d'évaluation académique */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-2">
          <Award className="w-6 h-6 text-[#5b21b6]" />
          <h2 className="text-sm font-extrabold text-slate-900">
            Excellence Scientifique &amp; Terrain
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Maîtrise avérée des sciences de l&apos;exposition, métrologie,
            toxicologie, ergonomie ou hygiène environnementale, attestée par
            vos diplômes et réalisations.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-2">
          <CheckCircle2 className="w-6 h-6 text-cyan-600" />
          <h2 className="text-sm font-extrabold text-slate-900">
            Rigueur Pédagogique
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Capacité à transmettre des méthodes rigoureuses (ARECC, AIHA, normes
            internationales) à un public de professionnels africains et
            internationaux.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-2">
          <ShieldCheck className="w-6 h-6 text-emerald-700" />
          <h2 className="text-sm font-extrabold text-slate-900">
            Intégrité &amp; Éthique
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Adhésion aux valeurs de discipline, d&apos;honnêteté scientifique et
            de transparence vis-à-vis des référentiels internationaux (OHTA).
          </p>
        </div>
      </section>

      {/* Formulaire de candidature */}
      <InstructorApplicationForm />
    </div>
  );
}
