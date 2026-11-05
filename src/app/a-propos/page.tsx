import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ShieldCheck,
  Target,
} from "lucide-react";
import { getDb } from "@/lib/db/store";

export default function AProposPage() {
  const db = getDb();
  const settings = db.site_settings;
  const leadInstructor = db.instructors[0];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="bg-gradient-to-br from-[#1e0b45] via-[#4c1d95] to-[#0f172a] rounded-3xl p-8 sm:p-12 text-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 space-y-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-cyan-300 text-xs font-bold">
            <ShieldCheck className="w-4 h-4" />
            Présentation Institutionnelle
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            LYNX ACADEMY — Une initiative d&apos;EHS LYNX AFRIK
          </h1>
          <p className="text-violet-100 leading-relaxed text-sm sm:text-base">
            {settings.institution_presentation}
          </p>
        </div>
        <div className="lg:col-span-4 bg-white rounded-2xl p-6 flex flex-col items-center gap-4 text-center text-slate-900">
          <img
            src="/images/logo-ehslynxafrik-compact.png"
            alt="Logo EHS LYNX AFRIK"
            className="h-20 w-auto object-contain"
          />
          <div className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
            Hygiène Industrielle &amp; Environnementale
          </div>
          <p className="text-xs text-slate-600">{settings.contact_address}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3 shadow-sm">
          <Target className="w-8 h-8 text-[#5b21b6]" />
          <h2 className="text-lg font-extrabold text-slate-900">
            Notre Vocation
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Faciliter l&apos;accès à la formation professionnelle de haut niveau
            en hygiène industrielle, métrologie des expositions et santé-sécurité
            au travail au Burkina Faso et en Afrique francophone.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3 shadow-sm">
          <Award className="w-8 h-8 text-cyan-600" />
          <h2 className="text-lg font-extrabold text-slate-900">
            Rigueur &amp; Intégrité Pédagogique
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Dispense des 8 modules du catalogue OHTA dans le strict respect des
            règles d&apos;évaluation et de certification internationales.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3 shadow-sm">
          <CheckCircle2 className="w-8 h-8 text-emerald-700" />
          <h2 className="text-lg font-extrabold text-slate-900">
            Accompagnement des Entreprises
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Formations inter-entreprises, sessions sur site industriel ou minier,
            évaluation des risques d&apos;expositions professionnelles et conseil.
          </p>
        </div>
      </div>

      {leadInstructor && (
        <section className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-9 shadow-sm flex flex-col md:flex-row items-center md:items-start gap-8">
          <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-violet-300 shadow-lg shrink-0 bg-violet-50">
            <img
              src={leadInstructor.photo_url || "/images/dionibe-some.png"}
              alt={leadInstructor.full_name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-2.5 text-center md:text-left">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-violet-100 text-[#5b21b6]">
              Direction &amp; Formateur Référent Agréé OHTA
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900">
              {leadInstructor.full_name}
            </h2>
            <p className="text-sm font-bold text-emerald-800">
              {leadInstructor.title}
            </p>
            <p className="text-xs font-semibold text-slate-600">
              {leadInstructor.qualifications}
            </p>
            <p className="text-sm text-slate-700 leading-relaxed pt-1">
              {leadInstructor.full_bio}
            </p>
          </div>
        </section>
      )}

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
