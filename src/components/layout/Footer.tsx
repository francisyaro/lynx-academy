import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, Shield } from "lucide-react";
import type { SiteSettings } from "@/types/database";

interface FooterProps {
  settings: SiteSettings;
}

export function Footer({ settings }: FooterProps) {
  return (
    <footer className="bg-[#1e0b45] text-slate-200 border-t border-violet-900/60 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Colonne 1 : Identité LYNX ACADEMY & EHS LYNX AFRIK */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-white p-1.5 rounded-xl">
                <img
                  src="/images/favicon-lynxacademy-grand.fw.png"
                  alt="LYNX ACADEMY"
                  className="h-12 w-auto object-contain"
                />
              </div>
              <div>
                <div className="text-lg font-extrabold text-white tracking-tight">
                  LYNX <span className="text-cyan-400">ACADEMY</span>
                </div>
                <div className="text-xs text-emerald-400 font-semibold">
                  Une plateforme d&apos;EHS LYNX AFRIK
                </div>
              </div>
            </div>
            <p className="text-sm text-violet-200/90 leading-relaxed">
              Plateforme numérique de formation professionnelle et
              d&apos;information en hygiène industrielle et hygiène
              environnementale.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <div className="bg-white px-2.5 py-1.5 rounded-lg inline-flex items-center">
                <img
                  src="/images/logo-ehslynxafrik-compact.png"
                  alt="Logo EHS LYNX AFRIK"
                  className="h-9 w-auto object-contain"
                />
              </div>
              <span className="text-xs text-violet-200">
                Organisme propriétaire &amp; opérateur pédagogique
              </span>
            </div>
          </div>

          {/* Colonne 2 : Rubriques & Catalogue */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-cyan-400 mb-4">
              Navigation &amp; Pôles
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/formations"
                  className="hover:text-cyan-300 transition"
                >
                  Catalogue des 8 modules OHTA
                </Link>
              </li>
              <li>
                <Link
                  href="/parcours-ohta"
                  className="hover:text-cyan-300 transition"
                >
                  Parcours international ICertOHTA
                </Link>
              </li>
              <li>
                <Link
                  href="/webinaires"
                  className="hover:text-cyan-300 transition"
                >
                  Webinaires techniques &amp; replays
                </Link>
              </li>
              <li>
                <Link
                  href="/bibliotheque"
                  className="hover:text-cyan-300 transition"
                >
                  Bibliothèque numérique spécialisée
                </Link>
              </li>
              <li>
                <Link
                  href="/actualites"
                  className="hover:text-cyan-300 transition"
                >
                  Actualités &amp; annonces
                </Link>
              </li>
              <li>
                <Link
                  href="/a-propos"
                  className="hover:text-cyan-300 transition"
                >
                  À propos d&apos;EHS LYNX AFRIK
                </Link>
              </li>
            </ul>
          </div>

          {/* Colonne 3 : Coordonnées EHS LYNX AFRIK */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-cyan-400 mb-4">
              Coordonnées Officielles
            </h3>
            <ul className="space-y-3 text-sm text-violet-100">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                <div>
                  <div>{settings.contact_address}</div>
                  <a
                    href="https://maps.app.goo.gl/PJ5CuxK676uXZ2CBA?g_st=iwb"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-cyan-300 hover:underline inline-block mt-0.5"
                  >
                    Voir la localisation Google Maps →
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                <div className="space-y-0.5">
                  <div>
                    <a
                      href={`mailto:${settings.contact_email}`}
                      className="hover:text-cyan-300 transition"
                    >
                      {settings.contact_email}
                    </a>
                  </div>
                  <div>
                    <a
                      href="mailto:dsome.ehslynx@gmail.com"
                      className="hover:text-cyan-300 transition"
                    >
                      dsome.ehslynx@gmail.com
                    </a>
                  </div>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                <div className="space-y-0.5">
                  <div>Burkina / WhatsApp : {settings.contact_phone_bf}</div>
                  <div className="text-xs text-violet-300">
                    International : {settings.contact_phone_int}
                  </div>
                </div>
              </li>
            </ul>
          </div>

          {/* Colonne 4 : Informations légales & Protection des données */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-cyan-400 mb-4">
              Cadre Légal &amp; Sécurité
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/mentions-legales"
                  className="hover:text-cyan-300 transition"
                >
                  Conditions Générales &amp; Mentions Légales
                </Link>
              </li>
              <li>
                <Link
                  href="/politique-confidentialite"
                  className="hover:text-cyan-300 transition"
                >
                  Politique de Confidentialité (Loi 037-2026/ALP)
                </Link>
              </li>
              <li>
                <Link
                  href="/parcours-ohta"
                  className="hover:text-cyan-300 transition"
                >
                  Règles d&apos;attribution OHTA &amp; ICertOHTA
                </Link>
              </li>
            </ul>

            <div className="mt-5 p-3 rounded-xl bg-violet-950/80 border border-violet-800/70 text-xs text-violet-200 flex items-start gap-2">
              <Shield className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                Paiements Mobile Money sécurisés côté serveur (Orange Money
                Burkina Faso). Aucun code PIN n&apos;est demandé sur ce site.
              </span>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-violet-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-violet-300">
          <p>
            © {new Date().getFullYear()} <strong>LYNX ACADEMY</strong> — Une
            plateforme appartenant à <strong>EHS LYNX AFRIK</strong>. Tous
            droits réservés.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={settings.social_links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-300"
            >
              LinkedIn
            </a>
            <a
              href={settings.social_links.facebook}
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-300"
            >
              Facebook
            </a>
            <a
              href={settings.social_links.youtube}
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-300"
            >
              YouTube
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
