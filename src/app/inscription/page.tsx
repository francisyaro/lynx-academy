"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Lock,
  Mail,
  ShieldCheck,
  User,
} from "lucide-react";

function RegisterFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const returnTo = searchParams.get("returnTo") || "";

  const [lastName, setLastName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "register",
          firstName,
          lastName,
          email,
          password,
          returnTo: returnTo || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Erreur lors de la création du compte.");
      }
      router.push(data.returnTo || "/espace-apprenant");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Erreur de création de compte."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-7 sm:p-9 space-y-6">
        <div className="text-center space-y-2">
          <img
            src="/images/favicon-lynxacademy-grand.fw.png"
            alt="LYNX ACADEMY"
            className="h-14 w-auto mx-auto object-contain"
          />
          <h1 className="text-2xl font-extrabold text-slate-900">
            Créer votre compte apprenant rapide
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Seules les informations strictement nécessaires sont demandées pour
            démarrer.
          </p>
        </div>

        {returnTo && (
          <div className="p-3.5 rounded-2xl bg-violet-50 border border-violet-200 text-xs text-[#4c1d95] font-semibold">
            Votre sélection de formation ou de webinaire est conservée : vous y
            reviendrez automatiquement dès votre compte créé.
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 flex items-start gap-2"
          >
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="reg-lastname"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                Nom *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  id="reg-lastname"
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Ex: Ouédraogo"
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="reg-firstname"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                Prénoms *
              </label>
              <input
                id="reg-firstname"
                type="text"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Ex: Aminata"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="reg-email"
              className="block text-xs font-bold text-slate-700 mb-1"
            >
              Adresse e-mail *
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                id="reg-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="aminata@entreprise.bf"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="reg-password"
              className="block text-xs font-bold text-slate-700 mb-1"
            >
              Mot de passe sécurisé (minimum 8 caractères) *
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                id="reg-password"
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Au moins 8 caractères"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            <span>
              Collecte minimale conforme à la loi n° 037-2026/ALP relative à la
              protection des données personnelles au Burkina Faso.
            </span>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl text-sm font-extrabold bg-[#5b21b6] text-white hover:bg-[#4c1d95] transition shadow-md cursor-pointer"
          >
            {loading
              ? "Création sécurisée du compte..."
              : "Créer mon compte et continuer"}
            <ArrowRight className="w-4 h-4 text-cyan-300" />
          </button>
        </form>

        <div className="text-center text-xs text-slate-600">
          Vous avez déjà un compte LYNX ACADEMY ?{" "}
          <Link
            href={
              returnTo
                ? `/connexion?returnTo=${encodeURIComponent(returnTo)}`
                : "/connexion"
            }
            className="font-bold text-[#5b21b6] hover:underline"
          >
            Se connecter
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function InscriptionPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-lg mx-auto p-12 text-center text-sm text-slate-500">
          Chargement du formulaire...
        </div>
      }
    >
      <RegisterFormContent />
    </Suspense>
  );
}
