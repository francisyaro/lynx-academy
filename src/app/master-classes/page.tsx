import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  GraduationCap,
  Layers,
  Users,
} from "lucide-react";

export const metadata = {
  title: "LYNX ACADEMY Master Classes — Hygiène Industrielle",
  description:
    "Master Classes en hygiène industrielle destinées aux médecins du travail, ingénieurs QHSE et ingénieurs SST pour déployer l'approche pluridisciplinaire en entreprise.",
};

export default function MasterClassesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* En-tête */}
      <section className="bg-gradient-to-br from-[#1e0b45] via-[#4c1d95] to-[#0f172a] rounded-3xl p-8 sm:p-12 text-white space-y-5">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-cyan-300 text-xs font-bold">
          <GraduationCap className="w-4 h-4" />
          LYNX ACADEMY MASTER CLASSES
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight">
          Master Classes en Hygiène Industrielle pour les Professionnels SST &amp; QHSE
        </h1>
        <p className="text-violet-100 max-w-3xl text-sm sm:text-base leading-relaxed">
          La série de Master Classes de LYNX ACADEMY est conçue pour répondre aux
          besoins spécifiques des professionnels des autres spécialités de la
          santé et sécurité au travail (médecins du travail, ingénieurs QHSE,
          ingénieurs SST, etc.). Elle vise à renforcer leurs connaissances et
          leurs compétences en matière de bonnes pratiques d&apos;hygiène
          industrielle, afin de favoriser le déploiement effectif de
          l&apos;approche pluridisciplinaire au sein des entreprises et des
          organisations nationales et sous-régionales.
        </p>
      </section>

      {/* Modalités & Forfaits Entreprises */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-2">
          <Building2 className="w-7 h-7 text-[#5b21b6]" />
          <h2 className="text-base font-extrabold text-slate-900">
            Format Présentiel (Inter ou Intra-entreprise)
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Les Master Classes sont proposées en présentiel, en inter-entreprises
            ou directement en intra-entreprise sur vos sites d&apos;exploitation.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-2">
          <Users className="w-7 h-7 text-cyan-600" />
          <h2 className="text-base font-extrabold text-slate-900">
            Effectif par cohorte
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Un effectif minimum de <strong>15 à 20 participants</strong> par
            cohorte est requis pour garantir la qualité des ateliers pratiques.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-2">
          <Layers className="w-7 h-7 text-emerald-700" />
          <h2 className="text-base font-extrabold text-slate-900">
            Forfaits Souscriptions Entreprises
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Des <strong>forfaits de 10 ou 20 participants</strong> sont
            disponibles pour les souscriptions entreprises et organisations.
          </p>
        </div>
      </section>

      {/* Détail des 2 Master Classes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Master Class 1 */}
        <article className="bg-white rounded-3xl border-2 border-violet-200 p-7 sm:p-9 shadow-sm flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="px-3.5 py-1 rounded-lg text-xs font-extrabold bg-[#5b21b6] text-white">
                MASTER CLASS 1
              </span>
              <span className="px-3 py-1 rounded-lg text-xs font-bold bg-violet-50 text-[#5b21b6]">
                Durée : 1 semaine • Théorie &amp; Pratique
              </span>
            </div>

            <h2 className="text-2xl font-extrabold text-slate-900">
              Les fondamentaux de l&apos;hygiène industrielle : Théorie et
              pratiques
            </h2>

            <p className="text-sm text-slate-600 leading-relaxed">
              Ce Master Class est un module de formation d&apos;une semaine
              alliant théorie et pratique afin de permettre aux participants de
              maîtriser les principes fondamentaux de l&apos;hygiène industrielle
              ainsi que les exigences réglementaires, normatives et techniques
              applicables à l&apos;évaluation et à la gestion des expositions
              professionnelles. Il offre une immersion dans les nouvelles
              méthodes, techniques et outils nécessaires pour anticiper,
              identifier, évaluer et maîtriser les expositions aux agents
              chimiques, physiques et biologiques, ainsi qu&apos;aux facteurs de
              risque ergonomiques et psychosociaux présents dans les milieux de
              travail.
            </p>

            <div className="pt-2 space-y-3">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#4c1d95]">
                Compétences attendues
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {[
                  "Définir l'hygiène industrielle, sa démarche et son rôle dans l'approche pluridisciplinaire.",
                  "Identifier les dangers et les situations dangereuses en milieu de travail.",
                  "Lire et interpréter les VLEP, et utiliser correctement les TLV et les BEI de l'ACGIH pour juger d'une exposition.",
                  "Évaluer l'exposition aux agents chimiques dans l'air et proposer des mesures de maîtrise.",
                  "Évaluer l'exposition aux agents physiques (bruit, ambiances thermiques, vibrations et rayonnements) et proposer des mesures de maîtrise.",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#5b21b6] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
            <span className="text-xs font-semibold text-slate-500">
              Inter-entreprises ou Intra-entreprise (sur site)
            </span>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-extrabold bg-[#5b21b6] text-white hover:bg-[#4c1d95] transition"
            >
              Demander une session / devis
              <ArrowRight className="w-4 h-4 text-cyan-300" />
            </Link>
          </div>
        </article>

        {/* Master Class 2 */}
        <article className="bg-white rounded-3xl border-2 border-cyan-200 p-7 sm:p-9 shadow-sm flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="px-3.5 py-1 rounded-lg text-xs font-extrabold bg-cyan-700 text-white">
                MASTER CLASS 2
              </span>
              <span className="px-3 py-1 rounded-lg text-xs font-bold bg-cyan-50 text-cyan-900">
                Pilotage &amp; Stratégie Entreprise
              </span>
            </div>

            <h2 className="text-2xl font-extrabold text-slate-900">
              Stratégie d&apos;élaboration, de mise en œuvre et de
              suivi-évaluation d&apos;un programme d&apos;hygiène industrielle en
              entreprise
            </h2>

            <p className="text-sm text-slate-600 leading-relaxed">
              Ce Master Class présente une stratégie, ainsi que les techniques et
              les outils, pour concevoir, déployer et piloter un programme
              d&apos;hygiène industrielle adapté à l&apos;entreprise, en
              s&apos;appuyant sur les acquis du Master Class 1.
            </p>

            <div className="pt-2 space-y-3">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-cyan-900">
                Compétences attendues
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {[
                  "Connaître les exigences d'un programme d'hygiène industrielle, conformément aux normes et aux principes de bonnes pratiques internationaux.",
                  "Maîtriser la stratégie d'évaluation et de gestion des expositions professionnelles selon le modèle de l'AIHA.",
                  "Déployer un programme d'hygiène industrielle et assurer son amélioration continue, en étroite collaboration avec un(e) hygiéniste industriel(le) certifié(e).",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-cyan-700 shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
            <span className="text-xs font-semibold text-slate-500">
              Forfaits 10 ou 20 participants disponibles
            </span>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-extrabold bg-cyan-700 text-white hover:bg-cyan-800 transition"
            >
              Demander un forfait entreprise
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
