"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  CreditCard,
  Globe,
  Lock,
  PlayCircle,
  ShieldCheck,
  Smartphone,
  Users,
} from "lucide-react";
import { formatDateFR, formatXOF } from "@/lib/utils/format";
import type {
  Course,
  CourseSession,
  Enrollment,
  Profile,
} from "@/types/database";

interface CourseEnrollmentWidgetProps {
  course: Course;
  sessions: CourseSession[];
  user: Omit<Profile, "password_hash"> | null;
  existingEnrollment?: Enrollment;
  autoOpenEnroll?: boolean;
}

export function CourseEnrollmentWidget({
  course,
  sessions,
  user,
  existingEnrollment,
  autoOpenEnroll = false,
}: CourseEnrollmentWidgetProps) {
  const router = useRouter();
  const openSessions = sessions.filter((s) => s.status === "open");
  const [selectedSessionId, setSelectedSessionId] = useState<string>(
    openSessions[0]?.id || ""
  );
  const [customerPhone, setCustomerPhone] = useState<string>(
    user?.phone || "+226 "
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pendingPaymentInfo, setPendingPaymentInfo] = useState<{
    paymentId: string;
    transactionRef: string;
    amountXof: number;
    instructions: string;
    providerMode: "sandbox" | "production";
  } | null>(null);
  const [showCheckoutForm, setShowCheckoutForm] = useState(autoOpenEnroll);

  const isAlreadyActive =
    existingEnrollment?.status === "active" ||
    existingEnrollment?.status === "completed";

  async function handleStartEnrollment() {
    setError(null);
    if (!user) {
      const returnTo = encodeURIComponent(
        `/formations/${course.slug}?enroll=1`
      );
      router.push(`/inscription?returnTo=${returnTo}`);
      return;
    }

    if (!course.is_free && !showCheckoutForm) {
      setShowCheckoutForm(true);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/enrollments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "course",
          courseId: course.id,
          sessionId: selectedSessionId || undefined,
          customerPhone,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Erreur lors de l'inscription.");
      }

      if (!data.requiresPayment) {
        router.push(`/espace-apprenant/cours/${course.slug}`);
        router.refresh();
        return;
      }

      setPendingPaymentInfo({
        paymentId: data.payment.id,
        transactionRef: data.payment.transaction_ref,
        amountXof: data.payment.amount_xof,
        instructions: data.payment.instructions_or_url,
        providerMode: data.payment.provider_mode,
      });
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue.");
    } finally {
      setLoading(false);
    }
  }

  async function handleSimulateOrangeMoneyWebhook(
    outcome: "SUCCESS" | "FAILED"
  ) {
    if (!pendingPaymentInfo) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/payments/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sandboxSimulate: true,
          paymentId: pendingPaymentInfo.paymentId,
          transactionRef: pendingPaymentInfo.transactionRef,
          outcome,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Erreur de notification paiement.");
      }
      if (outcome === "SUCCESS") {
        router.push(`/espace-apprenant/cours/${course.slug}`);
        router.refresh();
      } else {
        setError(
          "Le paiement a échoué ou a été annulé. Vous pouvez relancer une nouvelle tentative ci-dessous."
        );
        setPendingPaymentInfo(null);
        router.refresh();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur de vérification.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="bg-white rounded-3xl border-2 border-violet-200 shadow-xl p-6 space-y-6 lg:sticky lg:top-28">
        {/* En-tête Tarif */}
        <div className="pb-5 border-b border-slate-100 flex items-baseline justify-between gap-2">
          <div>
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-400">
              Tarif de la formation
            </span>
            <span className="text-3xl font-extrabold text-[#4c1d95]">
              {formatXOF(course.price_xof, course.is_free)}
            </span>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
            {course.modality}
          </span>
        </div>

        {/* Informations clés de la carte (Section 7.2) */}
        <div className="space-y-3 text-sm text-slate-700">
          <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
            <span className="flex items-center gap-2 text-slate-500">
              <Calendar className="w-4 h-4 text-[#5b21b6]" />
              Prochaine session
            </span>
            <span className="font-semibold text-right text-xs">
              {openSessions[0]?.start_date
                ? formatDateFR(openSessions[0].start_date)
                : "Configurable par l'administration"}
            </span>
          </div>

          <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
            <span className="flex items-center gap-2 text-slate-500">
              <Globe className="w-4 h-4 text-cyan-600" />
              Langue d&apos;enseignement
            </span>
            <span className="font-semibold">{course.language}</span>
          </div>

          <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
            <span className="flex items-center gap-2 text-slate-500">
              <Users className="w-4 h-4 text-emerald-700" />
              Places disponibles
            </span>
            <span className="font-semibold">
              {openSessions[0]?.max_seats
                ? `${Math.max(
                    0,
                    openSessions[0].max_seats - openSessions[0].seats_taken
                  )} places`
                : "Inscriptions ouvertes"}
            </span>
          </div>
        </div>

        {/* Sélecteur de session si plusieurs sessions sont programmées */}
        {openSessions.length > 0 && (
          <div>
            <label
              htmlFor="session-select"
              className="block text-xs font-bold text-slate-700 mb-1.5"
            >
              Choisir une session programmée :
            </label>
            <select
              id="session-select"
              value={selectedSessionId}
              onChange={(e) => setSelectedSessionId(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-medium bg-slate-50"
            >
              {openSessions.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label} ({s.modality}) — {formatDateFR(s.start_date)}
                </option>
              ))}
            </select>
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

        {/* État 1 : Déjà inscrit et confirmé */}
        {isAlreadyActive ? (
          <div className="space-y-3">
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center gap-2 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Vous êtes inscrit et votre accès pédagogique est actif.</span>
            </div>
            <Link
              href={`/espace-apprenant/cours/${course.slug}`}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold bg-emerald-700 text-white hover:bg-emerald-800 transition shadow-md"
            >
              <PlayCircle className="w-5 h-5" />
              Continuer ma formation
            </Link>
          </div>
        ) : pendingPaymentInfo ? (
          /* État 2 : Transaction Orange Money initialisée, en attente de confirmation serveur */
          <div className="p-4 rounded-2xl bg-amber-50/90 border border-amber-300 space-y-4">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-md text-[11px] font-extrabold uppercase bg-amber-200 text-amber-950">
                Vérification serveur en attente
              </span>
              <span className="text-xs font-bold text-amber-900">
                {formatXOF(pendingPaymentInfo.amountXof)}
              </span>
            </div>

            <p className="text-xs text-amber-950 leading-relaxed">
              {pendingPaymentInfo.instructions}
            </p>

            {pendingPaymentInfo.providerMode === "sandbox" && (
              <div className="pt-2 border-t border-amber-200 space-y-2">
                <p className="text-[11px] font-bold text-slate-700">
                  Simulateur de notification Webhook Orange Money (Environnement
                  de Test/Sandbox uniquement) :
                </p>
                <div className="grid grid-cols-1 gap-2">
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => handleSimulateOrangeMoneyWebhook("SUCCESS")}
                    className="w-full py-2.5 px-3 rounded-xl text-xs font-bold bg-emerald-700 text-white hover:bg-emerald-800 transition"
                  >
                    {loading
                      ? "Validation serveur en cours..."
                      : "Simuler Confirmation Serveur Orange Money (Succès)"}
                  </button>
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => handleSimulateOrangeMoneyWebhook("FAILED")}
                    className="w-full py-2 px-3 rounded-xl text-xs font-semibold border border-red-300 text-red-800 bg-white hover:bg-red-50 transition"
                  >
                    Simuler Échec de Transaction
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* État 3 : Bouton d'inscription et étape Orange Money */
          <div className="space-y-4">
            {showCheckoutForm && user && !course.is_free && (
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-[#4c1d95]">
                  <Smartphone className="w-4 h-4 text-orange-500" />
                  <span>Paiement Mobile Money — Orange Money Burkina Faso</span>
                </div>
                <div>
                  <label
                    htmlFor="om-phone"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Numéro de téléphone Orange Money :
                  </label>
                  <input
                    id="om-phone"
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+226 70 00 00 00"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                  />
                </div>
                <p className="text-[11px] text-slate-500">
                  <Lock className="w-3 h-3 inline mr-1" />
                  Ne saisissez jamais votre code PIN secret sur ce site.
                </p>
              </div>
            )}

            <button
              type="button"
              disabled={loading}
              onClick={handleStartEnrollment}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl text-base font-extrabold bg-[#5b21b6] text-white hover:bg-[#4c1d95] transition shadow-lg cursor-pointer"
            >
              <CreditCard className="w-5 h-5 text-cyan-300" />
              {loading
                ? "Traitement sécurisé..."
                : showCheckoutForm && user && !course.is_free
                  ? `Payer ${formatXOF(course.price_xof)} via Orange Money`
                  : "S'inscrire à cette formation"}
              <ArrowRight className="w-4 h-4" />
            </button>

            {!user && (
              <p className="text-center text-xs text-slate-500">
                Vous avez déjà un compte ?{" "}
                <Link
                  href={`/connexion?returnTo=${encodeURIComponent(
                    `/formations/${course.slug}?enroll=1`
                  )}`}
                  className="font-bold text-[#5b21b6] hover:underline"
                >
                  Connectez-vous directement
                </Link>
              </p>
            )}
          </div>
        )}

        <div className="pt-3 border-t border-slate-100 space-y-2 text-xs text-slate-500">
          <div className="flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            <span>
              Validation serveur sécurisée. Conforme aux règles de transparence
              OHTA et EHS LYNX AFRIK.
            </span>
          </div>
        </div>
      </div>

      {/* Barre d'action compacte Mobile-First en bas d'écran (Section 7.2) */}
      {!isAlreadyActive && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-3 flex items-center justify-between gap-3 shadow-2xl">
          <div>
            <span className="block text-[10px] uppercase font-bold text-slate-400">
              {course.code}
            </span>
            <span className="text-base font-extrabold text-[#4c1d95]">
              {formatXOF(course.price_xof, course.is_free)}
            </span>
          </div>
          <button
            type="button"
            disabled={loading}
            onClick={handleStartEnrollment}
            className="px-5 py-2.5 rounded-xl text-xs font-extrabold bg-[#5b21b6] text-white shadow-md"
          >
            S&apos;inscrire à cette formation
          </button>
        </div>
      )}
    </>
  );
}
