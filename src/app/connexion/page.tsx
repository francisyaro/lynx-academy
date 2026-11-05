"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  KeyRound,
  Lock,
  Mail,
  ShieldCheck,
} from "lucide-react";

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const returnTo = searchParams.get("returnTo") || "";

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
          action: "login",
          email,
          password,
          returnTo: returnTo || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Échec de connexion.");
      }
      router.push(data.returnTo || "/espace-apprenant");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur de connexion.");
    } finally {
      setLoading(false);
    }
  }

  function fillDemoAccount(demoEmail: string, demoPass: string) {
    setEmail(demoEmail);
    setPassword(demoPass);
  }

  return (
    <div className="max-w-md mx-auto px-4 py-14">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-7 sm:p-9 space-y-6">
        <div className="text-center space-y-2">
          <img
            src="/images/favicon-lynxacademy-grand.fw.png"
            alt="LYNX ACADEMY"
            className="h-16 w-auto mx-auto object-contain"
          />
          <h1 className="text-2xl font-extrabold text-slate-900">
            Connexion à votre espace
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Accédez à vos formations OHTA, webinaires, ressources et certificats.
          </p>
        </div>

        {returnTo && (
          <div className="p-3 rounded-xl bg-violet-50 border border-violet-200 text-xs text-[#4c1d95] font-medium">
            Connectez-vous pour reprendre automatiquement votre inscription en
            cours sans recommencer votre sélection.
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
          <div>
            <label
              htmlFor="login-email"
              className="block text-xs font-bold text-slate-700 mb-1"
            >
              Adresse e-mail professionnelle ou personnelle
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="exemple@entreprise.bf"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="block text-xs font-bold text-slate-700 mb-1"
            >
              Mot de passe
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                id="login-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl text-sm font-extrabold bg-[#5b21b6] text-white hover:bg-[#4c1d95] transition shadow-md cursor-pointer"
          >
            {loading ? "Connexion en cours..." : "Se connecter"}
            <ArrowRight className="w-4 h-4 text-cyan-300" />
          </button>
        </form>

        <div className="text-center text-xs text-slate-600">
          Vous n&apos;avez pas encore de compte ?{" "}
          <Link
            href={
              returnTo
                ? `/inscription?returnTo=${encodeURIComponent(returnTo)}`
                : "/inscription"
            }
            className="font-bold text-[#5b21b6] hover:underline"
          >
            Créer un compte rapide
          </Link>
        </div>

        {/* Accès rapides de test local / évaluation */}
        <div className="pt-4 border-t border-slate-200 space-y-2.5">
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
            <KeyRound className="w-3.5 h-3.5 text-[#5b21b6]" />
            Comptes pré-configurés pour vérification &amp; test :
          </div>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() =>
                fillDemoAccount("apprenant@ehslynx.com", "ApprenantLynx@2026")
              }
              className="p-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-violet-50 hover:border-violet-300 transition"
            >
              Apprenant
            </button>
            <button
              type="button"
              onClick={() =>
                fillDemoAccount("formateur@ehslynx.com", "FormateurLynx@2026")
              }
              className="p-2 rounded-xl border border-slate-200 text-xs font-semibold text-cyan-800 hover:bg-cyan-50 hover:border-cyan-300 transition"
            >
              Formateur
            </button>
            <button
              type="button"
              onClick={() =>
                fillDemoAccount("admin@ehslynx.com", "AdminLynx@2026")
              }
              className="p-2 rounded-xl border border-slate-200 text-xs font-semibold text-emerald-800 hover:bg-emerald-50 hover:border-emerald-300 transition"
            >
              Admin
            </button>
          </div>
          <p className="text-[11px] text-slate-400 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            Cliquez sur un rôle pour pré-remplir ses identifiants puis validez.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ConnexionPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-md mx-auto p-12 text-center text-sm text-slate-500">
          Chargement du formulaire sécurisé...
        </div>
      }
    >
      <LoginFormContent />
    </Suspense>
  );
}
