"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BookOpen,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  ShieldCheck,
  UserPlus,
  X,
} from "lucide-react";
import type { Profile } from "@/types/database";

interface NavbarProps {
  user: Omit<Profile, "password_hash"> | null;
}

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/formations", label: "Formations" },
  { href: "/parcours-ohta", label: "iCertOHTA" },
  { href: "/master-classes", label: "Master Classes" },
  { href: "/webinaires", label: "Webinaires" },
  { href: "/bibliotheque", label: "Bibliothèque" },
  { href: "/actualites", label: "Actualités" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

export function Navbar({ user }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  async function handleLogout() {
    await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "logout" }),
    });
    router.push("/");
    router.refresh();
  }

  const workspaceHref =
    user?.role === "admin"
      ? "/admin"
      : user?.role === "instructor"
        ? "/espace-formateur"
        : "/espace-apprenant";

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      {/* Bandeau institutionnel supérieur EHS LYNX AFRIK */}
      <div className="bg-[#2e1065] text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-cyan-400" />
            <span className="font-medium">
              Une plateforme officielle d&apos;<strong>EHS LYNX AFRIK</strong> — Hygiène Industrielle &amp; Hygiène Environnementale
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-violet-200">
            <span>Ouagadougou, Burkina Faso</span>
            <span>•</span>
            <a href="tel:+22605181881" className="hover:text-cyan-300 transition">
              +226 05 18 18 81
            </a>
            <span>•</span>
            <a href="mailto:info@ehslynx.com" className="hover:text-cyan-300 transition">
              info@ehslynx.com
            </a>
          </div>
        </div>
      </div>

      {/* Barre de navigation principale */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex flex-col items-center shrink-0 group focus:outline-none"
          aria-label="Accueil LYNX ACADEMY"
        >
          <div className="flex items-center gap-2.5">
            <img
              src="/images/favicon-lynxacademy-grand.fw.png"
              alt="Logo LYNX ACADEMY"
              className="h-11 w-auto object-contain transition-transform group-hover:scale-105"
            />
            <span className="text-lg font-extrabold tracking-tight text-[#4c1d95] leading-none whitespace-nowrap">
              LYNX <span className="text-cyan-600">ACADEMY</span>
            </span>
          </div>
          <span className="text-[10.5px] font-semibold text-emerald-700 tracking-wide whitespace-nowrap mt-0.5">
            Labor - Disciplina - Honestas
          </span>
        </Link>

        {/* Liens Desktop */}
        <nav
          aria-label="Navigation principale"
          className="hidden xl:flex items-center gap-1"
        >
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? "bg-violet-50 text-[#5b21b6] font-semibold"
                    : "text-slate-700 hover:bg-slate-100 hover:text-[#5b21b6]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions Compte Desktop */}
        <div className="hidden lg:flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-2">
              {user.role === "admin" && (
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100 transition"
                >
                  <ShieldCheck className="w-4 h-4" />
                  Administration
                </Link>
              )}
              {user.role === "instructor" && (
                <Link
                  href="/espace-formateur"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-cyan-50 text-cyan-800 border border-cyan-200 hover:bg-cyan-100 transition"
                >
                  <GraduationCap className="w-4 h-4" />
                  Espace Formateur
                </Link>
              )}
              <Link
                href={workspaceHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#5b21b6] text-white shadow-sm hover:bg-[#4c1d95] transition"
              >
                <LayoutDashboard className="w-4 h-4 text-cyan-300" />
                Accéder à mon espace
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                title="Se déconnecter"
                className="p-2.5 rounded-xl border border-slate-200 text-slate-600 hover:text-red-600 hover:bg-red-50 transition"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <>
              <Link
                href="/connexion"
                className="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#5b21b6] hover:bg-violet-50 transition"
              >
                Connexion
              </Link>
              <Link
                href="/inscription"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#5b21b6] text-white shadow-sm hover:bg-[#4c1d95] transition"
              >
                <UserPlus className="w-4 h-4 text-cyan-300" />
                Créer un compte
              </Link>
            </>
          )}
        </div>

        {/* Bouton Menu Mobile */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label="Ouvrir le menu de navigation"
          className="xl:hidden p-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Menu Mobile-First */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3 shadow-xl">
          <div className="grid grid-cols-1 gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`px-3.5 py-2.5 rounded-xl text-base font-medium ${
                  pathname === link.href
                    ? "bg-violet-50 text-[#5b21b6] font-semibold"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-200 flex flex-col gap-2.5">
            {user ? (
              <>
                <Link
                  href="/espace-apprenant"
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold bg-[#5b21b6] text-white"
                >
                  <BookOpen className="w-4 h-4 text-cyan-300" />
                  Accéder à mon espace ({user.first_name})
                </Link>
                {user.role === "admin" && (
                  <Link
                    href="/admin"
                    onClick={() => setMobileOpen(false)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-emerald-700 text-white"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    Back-Office Administrateur
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    handleLogout();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-red-200 text-red-700 bg-red-50"
                >
                  <LogOut className="w-4 h-4" />
                  Se déconnecter
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/connexion"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center px-4 py-3 rounded-xl text-sm font-semibold border border-violet-200 text-[#5b21b6] bg-violet-50/50"
                >
                  Connexion
                </Link>
                <Link
                  href="/inscription"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center px-4 py-3 rounded-xl text-sm font-semibold bg-[#5b21b6] text-white"
                >
                  Créer un compte rapide
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
