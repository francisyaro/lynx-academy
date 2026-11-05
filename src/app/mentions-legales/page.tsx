import React from "react";
import { getDb } from "@/lib/db/store";

export default function MentionsLegalesPage() {
  const settings = getDb().site_settings;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="bg-white rounded-3xl border border-slate-200 p-8 space-y-6 shadow-sm">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Mentions Légales &amp; Conditions Générales d&apos;Utilisation
        </h1>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="text-lg font-bold text-[#4c1d95]">
            1. Éditeur et propriétaire de la plateforme
          </h2>
          <p>
            La plateforme numérique <strong>LYNX ACADEMY</strong> est la
            propriété exclusive d&apos;<strong>EHS LYNX AFRIK</strong>.
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Adresse : {settings.contact_address}</li>
            <li>Courriel : {settings.contact_email}</li>
            <li>Téléphone (Burkina Faso) : {settings.contact_phone_bf}</li>
            <li>Téléphone (International) : {settings.contact_phone_int}</li>
          </ul>
        </section>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="text-lg font-bold text-[#4c1d95]">
            2. Conditions d&apos;inscription, de paiement et d&apos;annulation
          </h2>
          <p>
            Les tarifs des formations sont exprimés en Francs CFA (XOF). Pour
            toute formation payante, l&apos;accès pédagogique n&apos;est activé
            qu&apos;après confirmation serveur effective du paiement (notamment
            via Orange Money Burkina Faso).
          </p>
          <p>{settings.cancellation_policy}</p>
        </section>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="text-lg font-bold text-[#4c1d95]">
            3. Propriété intellectuelle et références OHTA
          </h2>
          <p>
            Les supports pédagogiques, documents de la bibliothèque numérique et
            contenus diffusés sur LYNX ACADEMY sont protégés par le droit
            d&apos;auteur. Toute reproduction ou diffusion non autorisée est
            strictement interdite. Les examens, résultats et certificats
            officiels relatifs aux modules OHTA et au diplôme international
            ICertOHTA obéissent exclusivement aux règles et procédures officielles
            définies par OHTA.
          </p>
        </section>
      </div>
    </div>
  );
}
