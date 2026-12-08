"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="bg-gradient-to-r from-[#2e1065] via-[#4c1d95] to-[#1e3a8a] rounded-3xl p-8 sm:p-10 text-white space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold">
          Contactez LYNX ACADEMY — EHS LYNX AFRIK
        </h1>
        <p className="text-violet-100 max-w-2xl text-sm sm:text-base">
          Besoin d&apos;une convention de formation pour votre entreprise,
          d&apos;une session intra-entreprise ou de renseignements sur le
          parcours OHTA ? Notre équipe vous répond rapidement.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-7 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <img
              src="/images/logo-ehslynxafrik-compact.png"
              alt="EHS LYNX AFRIK"
              className="h-12 w-auto object-contain"
            />
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                EHS-LYNX AFRIK
              </h2>
              <p className="text-xs text-emerald-700 font-semibold">
                Direction Pédagogique &amp; Conseil
              </p>
            </div>
          </div>

          <div className="space-y-4 text-sm text-slate-700">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#5b21b6] shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-slate-900">
                  Adresse &amp; Localisation
                </div>
                <div>02 BP 5922 Ouagadougou 02, Burkina Faso</div>
                <a
                  href="https://maps.app.goo.gl/PJ5CuxK676uXZ2CBA?g_st=iwb"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-bold text-[#5b21b6] hover:underline inline-block mt-1"
                >
                  Ouvrir sur Google Maps →
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-cyan-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="font-bold text-slate-900">Courriels officiels</div>
                <div>
                  <a
                    href="mailto:info@ehslynx.com"
                    className="text-[#5b21b6] font-semibold hover:underline"
                  >
                    info@ehslynx.com
                  </a>
                </div>
                <div>
                  <a
                    href="mailto:dsome.ehslynx@gmail.com"
                    className="text-[#5b21b6] font-semibold hover:underline"
                  >
                    dsome.ehslynx@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-slate-900">
                  Téléphone &amp; WhatsApp
                </div>
                <div>Burkina Faso : +226 05 18 18 81 / +226 63 62 71 71</div>
                <div>International : +1 646 269 8937</div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-3 text-xs font-bold">
              <a
                href="https://web.facebook.com/EhsLynxAfrik"
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 hover:bg-violet-50 hover:text-[#5b21b6]"
              >
                Facebook
              </a>
              <a
                href="https://www.linkedin.com/company/ehs-lynx-afrik/"
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 hover:bg-violet-50 hover:text-[#5b21b6]"
              >
                LinkedIn
              </a>
              <a
                href="https://www.youtube.com/@EHSLYNX"
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 hover:bg-violet-50 hover:text-[#5b21b6]"
              >
                YouTube
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-7 shadow-sm">
          {submitted ? (
            <div className="p-8 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h3 className="text-xl font-extrabold text-slate-900">
                Votre demande a bien été enregistrée
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                L&apos;équipe d&apos;EHS LYNX AFRIK a reçu votre message et
                vous recontactera aux coordonnées indiquées.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-violet-50 text-[#5b21b6]"
              >
                Envoyer un autre message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-xl font-extrabold text-slate-900">
                Formulaire de prise de contact &amp; expression de besoins
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="c-name"
                    className="block text-xs font-bold text-slate-700 mb-1"
                  >
                    Nom et prénoms *
                  </label>
                  <input
                    id="c-name"
                    required
                    type="text"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="c-org"
                    className="block text-xs font-bold text-slate-700 mb-1"
                  >
                    Entreprise / Organisation
                  </label>
                  <input
                    id="c-org"
                    type="text"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="c-email"
                    className="block text-xs font-bold text-slate-700 mb-1"
                  >
                    Adresse e-mail *
                  </label>
                  <input
                    id="c-email"
                    required
                    type="email"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="c-phone"
                    className="block text-xs font-bold text-slate-700 mb-1"
                  >
                    Téléphone / WhatsApp *
                  </label>
                  <input
                    id="c-phone"
                    required
                    type="tel"
                    placeholder="+226 ..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="c-subject"
                  className="block text-xs font-bold text-slate-700 mb-1"
                >
                  Objet de la demande *
                </label>
                <select
                  id="c-subject"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
                >
                  <option>Inscription individuelle à un module OHTA</option>
                  <option>Formation de groupe / Intra-entreprise</option>
                  <option>Demande de facture proforma employeur</option>
                  <option>
                    Évaluation des risques d&apos;expositions professionnelles
                  </option>
                  <option>Autre renseignement</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="c-msg"
                  className="block text-xs font-bold text-slate-700 mb-1"
                >
                  Votre message *
                </label>
                <textarea
                  id="c-msg"
                  required
                  rows={4}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-extrabold bg-[#5b21b6] text-white hover:bg-[#4c1d95]"
              >
                <Send className="w-4 h-4 text-cyan-300" />
                Envoyer ma demande
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
