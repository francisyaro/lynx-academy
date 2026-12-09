"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Send,
  ShieldCheck,
  UserCheck,
} from "lucide-react";

const EXPERTISE_OPTIONS = [
  "Hygiène industrielle (Principes & ARECC)",
  "Métrologie des substances dangereuses (gaz, vapeurs, poussières)",
  "Acoustique industrielle & Métrologie du bruit",
  "Ventilation industrielle & Contrôle des expositions",
  "Toxicologie & Biotoxicologie professionnelle",
  "Ambiances thermiques (WBGT, contrainte thermique)",
  "Amiante & Fibres minérales",
  "Ergonomie & Facteurs humains",
  "Hygiène environnementale & Qualité de l'air intérieur",
];

const PROGRAM_OPTIONS = [
  "Programme iCertOHTA (Modules OHTA)",
  "LYNX ACADEMY Master Classes",
  "Webinaires & Conférences techniques",
  "Rédaction de guides & ressources documentaires",
];

export function InstructorApplicationForm() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("Burkina Faso");
  const [city, setCity] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [cvOrPortfolioUrl, setCvOrPortfolioUrl] = useState("");
  const [highestDegree, setHighestDegree] = useState("");
  const [certifications, setCertifications] = useState("");
  const [yearsExperience, setYearsExperience] = useState<number>(5);
  const [expertiseDomains, setExpertiseDomains] = useState<string[]>([]);
  const [targetPrograms, setTargetPrograms] = useState<string[]>([
    "Programme iCertOHTA (Modules OHTA)",
  ]);
  const [teachingExperience, setTeachingExperience] = useState("");
  const [motivation, setMotivation] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  function toggleItem(
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>,
    value: string
  ) {
    setList(
      list.includes(value) ? list.filter((v) => v !== value) : [...list, value]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (expertiseDomains.length === 0) {
      setError(
        "Veuillez sélectionner au moins un domaine d'expertise en hygiène industrielle ou environnementale."
      );
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/instructor-applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          phone,
          country,
          city: city || undefined,
          linkedinUrl: linkedinUrl || undefined,
          cvOrPortfolioUrl: cvOrPortfolioUrl || undefined,
          highestDegree,
          certifications: certifications || undefined,
          yearsExperience,
          expertiseDomains,
          targetPrograms,
          teachingExperience,
          motivation,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(
          data.error || "Erreur lors de la soumission du dossier."
        );
      }
      setSubmittedRef(data.application.reference);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Une erreur est survenue lors de l'envoi."
      );
    } finally {
      setLoading(false);
    }
  }

  if (submittedRef) {
    return (
      <div className="bg-white rounded-3xl border-2 border-emerald-200 p-8 sm:p-12 text-center space-y-5 shadow-sm">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-9 h-9" />
        </div>
        <span className="inline-block px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200">
          Dossier enregistré • Référence : {submittedRef}
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Votre candidature a bien été transmise à la Direction Académique
        </h2>
        <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Merci <strong>{firstName} {lastName}</strong>. Le Comité Académique de{" "}
          <strong>LYNX ACADEMY (EHS LYNX AFRIK)</strong> examinera vos titres,
          certifications et propositions pédagogiques et vous contactera à
          l&apos;adresse <strong>{email}</strong>.
        </p>
        <div className="pt-4 flex flex-wrap justify-center gap-3">
          <Link
            href="/a-propos"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold bg-[#5b21b6] text-white hover:bg-[#4c1d95]"
          >
            Découvrir l&apos;équipe pédagogique
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold border border-slate-300 text-slate-700 hover:bg-slate-50"
          >
            Retour à l&apos;accueil
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl border border-slate-200 shadow-lg p-6 sm:p-10 space-y-10"
    >
      {error && (
        <div
          role="alert"
          className="p-4 rounded-2xl bg-red-50 border border-red-200 text-xs sm:text-sm text-red-800 flex items-start gap-2.5 font-medium"
        >
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* ÉTAPE 1 : IDENTITÉ & COORDONNÉES */}
      <section className="space-y-5">
        <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
          <span className="w-8 h-8 rounded-full bg-[#5b21b6] text-white text-sm font-extrabold flex items-center justify-center shrink-0">
            1
          </span>
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Identité &amp; Coordonnées du Candidat
            </h2>
            <p className="text-xs text-slate-500">
              Informations nécessaires pour le traitement confidentiel de votre
              dossier
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <label
              htmlFor="app-lastname"
              className="block text-xs font-bold text-slate-700 mb-1"
            >
              Nom *
            </label>
            <input
              id="app-lastname"
              type="text"
              required
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Ex: OUÉDRAOGO"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
            />
          </div>
          <div>
            <label
              htmlFor="app-firstname"
              className="block text-xs font-bold text-slate-700 mb-1"
            >
              Prénoms *
            </label>
            <input
              id="app-firstname"
              type="text"
              required
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="Ex: Dr. Issaka"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
            />
          </div>

          <div>
            <label
              htmlFor="app-email"
              className="block text-xs font-bold text-slate-700 mb-1"
            >
              Courriel professionnel *
            </label>
            <input
              id="app-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nom@organisation.org"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
            />
          </div>
          <div>
            <label
              htmlFor="app-phone"
              className="block text-xs font-bold text-slate-700 mb-1"
            >
              Téléphone / WhatsApp *
            </label>
            <input
              id="app-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+226 70 00 00 00"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
            />
          </div>

          <div>
            <label
              htmlFor="app-country"
              className="block text-xs font-bold text-slate-700 mb-1"
            >
              Pays de résidence *
            </label>
            <input
              id="app-country"
              type="text"
              required
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
            />
          </div>
          <div>
            <label
              htmlFor="app-city"
              className="block text-xs font-bold text-slate-700 mb-1"
            >
              Ville
            </label>
            <input
              id="app-city"
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Ex: Ouagadougou"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
            />
          </div>

          <div>
            <label
              htmlFor="app-linkedin"
              className="block text-xs font-bold text-slate-700 mb-1"
            >
              Profil LinkedIn (recommandé)
            </label>
            <input
              id="app-linkedin"
              type="url"
              value={linkedinUrl}
              onChange={(e) => setLinkedinUrl(e.target.value)}
              placeholder="https://www.linkedin.com/in/..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
            />
          </div>
          <div>
            <label
              htmlFor="app-cv"
              className="block text-xs font-bold text-slate-700 mb-1"
            >
              Lien vers votre CV / Portfolio académique (Drive, ORCID...)
            </label>
            <input
              id="app-cv"
              type="url"
              value={cvOrPortfolioUrl}
              onChange={(e) => setCvOrPortfolioUrl(e.target.value)}
              placeholder="https://..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
            />
          </div>
        </div>
      </section>

      {/* ÉTAPE 2 : TITRES ACADÉMIQUES & DOMAINES D'EXPERTISE */}
      <section className="space-y-5">
        <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
          <span className="w-8 h-8 rounded-full bg-cyan-700 text-white text-sm font-extrabold flex items-center justify-center shrink-0">
            2
          </span>
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Qualifications Académiques, Certifications &amp; Expertise
            </h2>
            <p className="text-xs text-slate-500">
              Éléments évalués par la Direction Académique
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="sm:col-span-2">
            <label
              htmlFor="app-degree"
              className="block text-xs font-bold text-slate-700 mb-1"
            >
              Diplôme universitaire le plus élevé *
            </label>
            <input
              id="app-degree"
              type="text"
              required
              value={highestDegree}
              onChange={(e) => setHighestDegree(e.target.value)}
              placeholder="Ex: PhD Toxicologie, PharmD, Master II Hygiène Industrielle, Ingénieur..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
            />
          </div>
          <div>
            <label
              htmlFor="app-years"
              className="block text-xs font-bold text-slate-700 mb-1"
            >
              Années d&apos;expérience *
            </label>
            <input
              id="app-years"
              type="number"
              required
              min={0}
              max={60}
              value={yearsExperience}
              onChange={(e) => setYearsExperience(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="app-certs"
            className="block text-xs font-bold text-slate-700 mb-1"
          >
            Certifications professionnelles &amp; agréments (CIH, CSP, CPH,
            iCertOHTA, Formateur agréé OHTA, NEBOSH, etc.)
          </label>
          <input
            id="app-certs"
            type="text"
            value={certifications}
            onChange={(e) => setCertifications(e.target.value)}
            placeholder="Listez vos certifications vérifiables (laissez vide si aucune)"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
          />
        </div>

        <div className="space-y-2.5">
          <span className="block text-xs font-bold text-slate-700">
            Domaines d&apos;expertise technique * (sélectionnez un ou plusieurs)
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {EXPERTISE_OPTIONS.map((domain) => {
              const checked = expertiseDomains.includes(domain);
              return (
                <label
                  key={domain}
                  className={`flex items-start gap-2.5 p-3 rounded-xl border text-xs sm:text-sm cursor-pointer transition ${
                    checked
                      ? "bg-violet-50 border-[#5b21b6] text-[#4c1d95] font-semibold"
                      : "bg-slate-50/70 border-slate-200 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      toggleItem(expertiseDomains, setExpertiseDomains, domain)
                    }
                    className="mt-0.5 accent-[#5b21b6]"
                  />
                  <span>{domain}</span>
                </label>
              );
            })}
          </div>
        </div>
      </section>

      {/* ÉTAPE 3 : ENGAGEMENT PÉDAGOGIQUE & MOTIVATION */}
      <section className="space-y-5">
        <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
          <span className="w-8 h-8 rounded-full bg-emerald-700 text-white text-sm font-extrabold flex items-center justify-center shrink-0">
            3
          </span>
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Engagement Pédagogique &amp; Motivation
            </h2>
            <p className="text-xs text-slate-500">
              Précisez les formats dans lesquels vous souhaitez intervenir
            </p>
          </div>
        </div>

        <div className="space-y-2.5">
          <span className="block text-xs font-bold text-slate-700">
            Pôles d&apos;intervention souhaités
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {PROGRAM_OPTIONS.map((prog) => {
              const checked = targetPrograms.includes(prog);
              return (
                <label
                  key={prog}
                  className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs sm:text-sm cursor-pointer transition ${
                    checked
                      ? "bg-cyan-50 border-cyan-600 text-cyan-950 font-semibold"
                      : "bg-slate-50/70 border-slate-200 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      toggleItem(targetPrograms, setTargetPrograms, prog)
                    }
                    className="accent-cyan-700"
                  />
                  <span>{prog}</span>
                </label>
              );
            })}
          </div>
        </div>

        <div>
          <label
            htmlFor="app-teaching"
            className="block text-xs font-bold text-slate-700 mb-1"
          >
            Expérience pédagogique ou d&apos;animation (cours, ateliers,
            webinaires, encadrement) *
          </label>
          <textarea
            id="app-teaching"
            required
            rows={3}
            value={teachingExperience}
            onChange={(e) => setTeachingExperience(e.target.value)}
            placeholder="Décrivez brièvement vos expériences d'enseignement, d'encadrement ou d'animation technique..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
          />
        </div>

        <div>
          <label
            htmlFor="app-motivation"
            className="block text-xs font-bold text-slate-700 mb-1"
          >
            Motivation &amp; contribution envisagée à LYNX ACADEMY *
          </label>
          <textarea
            id="app-motivation"
            required
            minLength={20}
            rows={4}
            value={motivation}
            onChange={(e) => setMotivation(e.target.value)}
            placeholder="Expliquez pourquoi vous souhaitez rejoindre l'équipe pédagogique de LYNX ACADEMY et les thématiques que vous proposez..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
          />
        </div>
      </section>

      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5">
        <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
        <span>
          Les données soumises sont traitées exclusivement par la Direction
          Académique d&apos;EHS LYNX AFRIK dans le respect de la confidentialité
          et de la loi n° 037-2026/ALP au Burkina Faso.
        </span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <div className="flex items-center gap-4 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <GraduationCap className="w-4 h-4 text-[#5b21b6]" />
            Comité Académique
          </span>
          <span className="inline-flex items-center gap-1">
            <Award className="w-4 h-4 text-cyan-600" />
            Excellence pédagogique
          </span>
          <span className="inline-flex items-center gap-1">
            <BookOpen className="w-4 h-4 text-emerald-700" />
            Approche terrain
          </span>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl text-sm font-extrabold bg-[#5b21b6] text-white hover:bg-[#4c1d95] transition shadow-lg cursor-pointer"
        >
          <Send className="w-4 h-4 text-cyan-300" />
          {loading
            ? "Transmission du dossier..."
            : "Soumettre ma candidature"}
        </button>
      </div>
    </form>
  );
}

export function JoinFacultyBanner() {
  return (
    <section className="bg-gradient-to-r from-[#2e1065] via-[#4c1d95] to-[#1e3a8a] rounded-3xl p-7 sm:p-10 text-white shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
      <div className="space-y-2 max-w-2xl">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-cyan-300 text-xs font-bold">
          <UserCheck className="w-4 h-4" />
          Appel à Experts &amp; Instructeurs
        </span>
        <h3 className="text-xl sm:text-2xl font-extrabold">
          Vous souhaitez rejoindre l&apos;équipe pédagogique de LYNX ACADEMY ?
        </h3>
        <p className="text-xs sm:text-sm text-violet-100 leading-relaxed">
          Hygiénistes industriels, toxicologues, chercheurs, formateurs agréés
          OHTA ou spécialistes en hygiène environnementale : soumettez votre
          candidature auprès de notre Direction Académique.
        </p>
      </div>

      <Link
        href="/rejoindre-equipe-pedagogique"
        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-extrabold bg-cyan-400 text-slate-950 hover:bg-cyan-300 transition shadow-md shrink-0"
      >
        Postuler comme instructeur
        <ArrowRight className="w-4 h-4" />
      </Link>
    </section>
  );
}
