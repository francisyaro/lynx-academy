import React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Award,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { getPublicCourses } from "@/lib/services/platform";
import { formatXOF } from "@/lib/utils/format";

export default function ParcoursOhtaPage() {
  const courses = getPublicCourses({ ohtaOnly: true });
  const foundation = courses.filter((c) => c.ohta_track_type === "foundation");
  const mandatory = courses.filter(
    (c) => c.ohta_track_type === "core_mandatory"
  );
  const optional = courses.filter(
    (c) => c.ohta_track_type === "intermediate_optional"
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* En-tête */}
      <div className="bg-gradient-to-br from-[#1e0b45] via-[#4c1d95] to-[#0f172a] rounded-3xl p-8 sm:p-12 text-white space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-cyan-300 text-xs font-bold">
              <Award className="w-4 h-4" />
              Filière Internationale en Hygiène du Travail
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold">
              Comprendre les Modules OHTA et l&apos;Éligibilité au Parcours
              International ICertOHTA
            </h1>
            <p className="text-violet-100 text-sm sm:text-base leading-relaxed">
              LYNX ACADEMY (EHS LYNX AFRIK) dispense les huit (8) modules du
              catalogue initial et accompagne les professionnels dans la
              préparation rigoureuse des qualifications en hygiène du travail.
            </p>
          </div>
          <div className="bg-white p-4 rounded-2xl shrink-0 self-start">
            <img
              src="/images/logo-ohta.png"
              alt="Logo OHTA"
              className="h-16 w-auto object-contain"
            />
          </div>
        </div>
      </div>

      {/* Aperçu du programme iCertOHTA (4 points officiels du docx) */}
      <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#5b21b6]">
            International Certificate in Occupational Hygiene
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
            Aperçu du programme iCertOHTA
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-5 rounded-2xl bg-violet-50/50 border border-violet-200 space-y-2.5">
            <h3 className="text-base font-extrabold text-[#4c1d95]">
              1. Qu&apos;est-ce que le programme iCertOHTA ?
            </h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
              <li>
                • <strong>Formation certifiante en hygiène du travail</strong> :
                renforcement des compétences en anticipation, reconnaissance,
                évaluation et maîtrise des expositions aux agents chimiques,
                physiques et biologiques.
              </li>
              <li>
                • <strong>Reconnaissance internationale</strong> : certificat
                reconnu par plusieurs organismes de certification, notamment le{" "}
                <strong>BGC</strong> (États-Unis) et le <strong>CRBOH</strong>{" "}
                (Canada).
              </li>
              <li>
                • <strong>Préparation aux certifications professionnelles</strong>{" "}
                : il ne constitue pas une certification de type CIH, mais prépare
                aux examens de certification en hygiène industrielle.
              </li>
              <li>
                • <strong>Formation professionnalisante</strong> : parcours
                structuré de développement des compétences techniques (et non un
                diplôme universitaire).
              </li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-cyan-50/50 border border-cyan-200 space-y-2.5">
            <h3 className="text-base font-extrabold text-cyan-900">
              2. À qui s&apos;adresse le programme iCertOHTA ?
            </h3>
            <ul className="space-y-1 text-xs sm:text-sm text-slate-700">
              <li>• Spécialistes en hygiène industrielle et environnementale</li>
              <li>• Responsables et techniciens QHSE</li>
              <li>• Consultants en hygiène industrielle et environnement</li>
              <li>• Cadres et responsables d&apos;entreprises industrielles</li>
              <li>• Inspecteurs et contrôleurs techniques</li>
              <li>• Superviseurs et responsables d&apos;équipes</li>
              <li>
                • Étudiants et jeunes diplômés souhaitant se spécialiser en
                hygiène industrielle
              </li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <h3 className="text-base font-extrabold text-slate-900">
              3. Structure du programme iCertOHTA (6 requis + 1 recommandé)
            </h3>
            <ul className="space-y-1 text-xs sm:text-sm text-slate-700">
              <li>
                • <strong>4 modules obligatoires</strong> : OHTA 501, 503, 505 et
                507 (350 000 FCFA / module).
              </li>
              <li>
                • <strong>2 modules au choix</strong> parmi : OHTA 502, 504 ou
                506 (350 000 FCFA / module).
              </li>
              <li>
                • <strong>1 module recommandé</strong> : OHTA 201 (250 000 FCFA).
              </li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-emerald-50/50 border border-emerald-200 space-y-2">
            <h3 className="text-base font-extrabold text-emerald-900">
              4. Modalités pédagogiques
            </h3>
            <ul className="space-y-1 text-xs sm:text-sm text-slate-700">
              <li>• À distance (virtuel)</li>
              <li>• En format hybride</li>
              <li>• En présentiel</li>
              <li>• En intra-entreprise (sur les sites d&apos;opérations)</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Les 4 distinctions essentielles (Section 8) */}
      <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
          Les 4 niveaux de distinction réglementaire et pédagogique
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              step: "1. Suivi de la formation",
              desc: "Participation aux sessions pédagogiques et progression sur le lecteur LMS de LYNX ACADEMY.",
            },
            {
              step: "2. Réussite à un module OHTA",
              desc: "Validation de l'examen officiel correspondant au module selon les procédures et barèmes définis par OHTA.",
            },
            {
              step: "3. Certificat officiel de module",
              desc: "Délivré selon la procédure officielle OHTA après confirmation des résultats. Jamais généré automatiquement par la plateforme.",
            },
            {
              step: "4. Éligibilité ICertOHTA",
              desc: "Requiert 6 modules intermédiaires officiellement validés (les 4 obligatoires + 2 optionnels admissibles) et le respect des exigences OHTA.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2"
            >
              <div className="text-sm font-extrabold text-[#5b21b6]">
                {item.step}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3 text-xs sm:text-sm text-amber-950">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <strong>Avertissement important :</strong> Le module{" "}
            <strong>OHTA201 (Principes de base en hygiène du travail)</strong>{" "}
            constitue une formation fondamentale d&apos;introduction, mais{" "}
            <strong>
              ne doit pas être compté parmi les six (6) modules intermédiaires
              exigés
            </strong>{" "}
            pour l&apos;éligibilité au diplôme international ICertOHTA.
          </div>
        </div>
      </section>

      {/* Détail des 3 groupes de modules */}
      <div className="space-y-10">
        {/* Groupe A : 4 Modules Intermédiaires Obligatoires */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase text-[#5b21b6]">
                Étape Clé 1 / 2 pour ICertOHTA
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900">
                Les 4 Modules Intermédiaires Obligatoires
              </h2>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-violet-100 text-[#5b21b6]">
              4 / 4 exigés
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {mandatory.map((c) => (
              <div
                key={c.id}
                className="bg-white rounded-2xl border-2 border-violet-200 p-6 shadow-sm flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-lg text-xs font-extrabold bg-[#5b21b6] text-white">
                      {c.code} — Obligatoire
                    </span>
                    <span className="text-sm font-extrabold text-[#4c1d95]">
                      {formatXOF(c.price_xof)}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{c.title}</h3>
                  <p className="text-xs text-slate-600">{c.subtitle}</p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Requis pour ICertOHTA
                  </span>
                  <Link
                    href={`/formations/${c.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#5b21b6] hover:underline"
                  >
                    Voir le programme <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Groupe B : 3 Modules Intermédiaires Optionnels */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase text-cyan-700">
                Étape Clé 2 / 2 pour ICertOHTA
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900">
                Les Modules Intermédiaires Optionnels Proposés
              </h2>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-cyan-100 text-cyan-900">
              Au moins 2 options à valider
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {optional.map((c) => (
              <div
                key={c.id}
                className="bg-white rounded-2xl border border-cyan-200 p-6 shadow-sm flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-lg text-xs font-extrabold bg-cyan-700 text-white">
                      {c.code} — Optionnel
                    </span>
                    <span className="text-sm font-extrabold text-[#4c1d95]">
                      {formatXOF(c.price_xof)}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {c.title}
                  </h3>
                  <p className="text-xs text-slate-600">{c.subtitle}</p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-cyan-800 font-semibold">
                    Admissible ICertOHTA
                  </span>
                  <Link
                    href={`/formations/${c.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#5b21b6] hover:underline"
                  >
                    Découvrir <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Groupe C : Module Fondamental OHTA201 */}
        <section className="space-y-4">
          <div>
            <span className="text-xs font-extrabold uppercase text-emerald-700">
              Base Pédagogique Initiale
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900">
              Module Fondamental (Hors quota des 6 modules intermédiaires)
            </h2>
          </div>

          {foundation.map((c) => (
            <div
              key={c.id}
              className="bg-white rounded-2xl border border-emerald-200 p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-lg text-xs font-extrabold bg-emerald-700 text-white">
                    {c.code} — Fondamental
                  </span>
                  <span className="text-sm font-extrabold text-[#4c1d95]">
                    {formatXOF(c.price_xof)}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900">{c.title}</h3>
                <p className="text-xs text-slate-600">{c.description}</p>
              </div>
              <Link
                href={`/formations/${c.slug}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold bg-[#5b21b6] text-white hover:bg-[#4c1d95] shrink-0"
              >
                Consulter le module OHTA201
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </section>
      </div>

      {/* Appel à l'action vers le calculateur personnel */}
      <div className="bg-violet-950 text-white rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-cyan-300 text-xs font-bold uppercase">
            <ShieldCheck className="w-4 h-4" />
            Suivi personnalisé dans votre espace apprenant
          </div>
          <h3 className="text-xl font-extrabold">
            Suivez vos modules validés et votre progression vers ICertOHTA
          </h3>
          <p className="text-xs sm:text-sm text-violet-200 max-w-2xl">
            Votre tableau de bord calcule automatiquement les modules suivis,
            les examens officiels confirmés et les modules restants.
          </p>
        </div>
        <Link
          href="/espace-apprenant"
          className="px-6 py-3.5 rounded-xl font-bold bg-cyan-400 text-slate-950 hover:bg-cyan-300 transition shrink-0"
        >
          Accéder à mon suivi OHTA
        </Link>
      </div>
    </div>
  );
}
