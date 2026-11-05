"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, ExternalLink, Video } from "lucide-react";
import { formatXOF } from "@/lib/utils/format";
import type { Profile, Webinar, WebinarRegistration } from "@/types/database";

interface WebinarRegistrationButtonProps {
  webinar: Webinar;
  user: Omit<Profile, "password_hash"> | null;
  existingRegistration?: WebinarRegistration;
}

export function WebinarRegistrationButton({
  webinar,
  user,
  existingRegistration,
}: WebinarRegistrationButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pendingTx, setPendingTx] = useState<{
    paymentId: string;
    transactionRef: string;
  } | null>(null);

  const isConfirmed = existingRegistration?.status === "confirmed";

  async function handleRegister() {
    setError(null);
    if (!user) {
      router.push(`/inscription?returnTo=${encodeURIComponent("/webinaires")}`);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/enrollments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "webinar",
          webinarId: webinar.id,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Erreur d'inscription.");

      if (!data.requiresPayment) {
        router.refresh();
        return;
      }

      setPendingTx({
        paymentId: data.payment.id,
        transactionRef: data.payment.transaction_ref,
      });
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur.");
    } finally {
      setLoading(false);
    }
  }

  async function handleConfirmWebhook() {
    if (!pendingTx) return;
    setLoading(true);
    try {
      await fetch("/api/payments/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sandboxSimulate: true,
          paymentId: pendingTx.paymentId,
          transactionRef: pendingTx.transactionRef,
          outcome: "SUCCESS",
        }),
      });
      setPendingTx(null);
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  if (isConfirmed) {
    return (
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          Inscription confirmée — Accès Zoom déverrouillé
        </div>
        <div>
          <a
            href={webinar.zoom_meeting_url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#5b21b6] text-white hover:bg-[#4c1d95]"
          >
            Rejoindre la salle Zoom protégée
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {error && <p className="text-xs text-red-600 font-semibold">{error}</p>}

      {pendingTx ? (
        <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 space-y-2">
          <p className="text-xs text-amber-900 font-semibold">
            Paiement Orange Money ({formatXOF(webinar.price_xof)}) en attente de
            validation serveur ({pendingTx.transactionRef}).
          </p>
          <button
            type="button"
            disabled={loading}
            onClick={handleConfirmWebhook}
            className="px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-700 text-white"
          >
            {loading
              ? "Validation..."
              : "Simuler Confirmation Serveur Orange Money (Sandbox)"}
          </button>
        </div>
      ) : (
        <button
          type="button"
          disabled={loading}
          onClick={handleRegister}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-[#5b21b6] text-white hover:bg-[#4c1d95] transition cursor-pointer"
        >
          <Video className="w-4 h-4 text-cyan-300" />
          {loading
            ? "Inscription..."
            : webinar.is_free
              ? "S'inscrire gratuitement"
              : `S'inscrire (${formatXOF(webinar.price_xof)})`}
        </button>
      )}
    </div>
  );
}
