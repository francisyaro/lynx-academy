import React from "react";

export default function PolitiqueConfidentialitePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="bg-white rounded-3xl border border-slate-200 p-8 space-y-6 shadow-sm">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Politique de Confidentialité &amp; Protection des Données Personnelles
        </h1>

        <p className="text-sm text-slate-600">
          La présente politique encadre la collecte, le traitement et la
          protection des données à caractère personnel sur la plateforme{" "}
          <strong>LYNX ACADEMY (EHS LYNX AFRIK)</strong>, en tenant compte de la
          législation burkinabè applicable, notamment la{" "}
          <strong>
            loi n° 037-2026/ALP du 3 août 2026 relative à la protection des
            données personnelles
          </strong>
          .
        </p>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="text-lg font-bold text-[#4c1d95]">
            1. Principe de collecte minimale
          </h2>
          <p>
            Nous ne collectons que les données strictement nécessaires à la
            création de votre compte apprenant, à la gestion de vos inscriptions,
            à l&apos;exécution des paiements et au suivi de vos formations :
            nom, prénoms, adresse e-mail et, lorsque requis pour le règlement ou
            les informations pratiques de session, numéro de téléphone.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="text-lg font-bold text-[#4c1d95]">
            2. Sécurité financière et secret des transactions
          </h2>
          <p>
            LYNX ACADEMY ne demande et ne stocke jamais le code PIN secret
            Mobile Money (Orange Money) des utilisateurs. Les transactions sont
            vérifiées par échanges serveur signés et journalisés.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="text-lg font-bold text-[#4c1d95]">
            3. Droits des personnes concernées
          </h2>
          <p>
            Vous disposez d&apos;un droit d&apos;accès, de rectification, de
            mise à jour et de suppression de vos données personnelles. Pour
            exercer vos droits, contactez : <strong>info@ehslynx.com</strong>.
          </p>
        </section>
      </div>
    </div>
  );
}
