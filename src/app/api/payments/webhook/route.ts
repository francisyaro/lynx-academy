import { NextResponse } from "next/server";
import { getDb } from "@/lib/db/store";
import {
  getPaymentProvider,
  type WebhookNotificationPayload,
} from "@/lib/payments/provider";
import { processPaymentWebhookNotification } from "@/lib/services/platform";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Si l'appel provient du simulateur de test Sandbox explicitement identifié en environnement de dev/test
    if (body.sandboxSimulate === true) {
      const provider = getPaymentProvider();
      if (provider.mode === "production") {
        return NextResponse.json(
          {
            error:
              "La simulation Sandbox est strictement désactivée en environnement de production.",
          },
          { status: 403 }
        );
      }

      const db = getDb();
      const payment = db.payments.find(
        (p) =>
          p.id === body.paymentId || p.transaction_ref === body.transactionRef
      );
      if (!payment) {
        return NextResponse.json(
          { error: "Transaction introuvable." },
          { status: 404 }
        );
      }

      const simulatedOutcome: "SUCCESS" | "FAILED" =
        body.outcome === "FAILED" ? "FAILED" : "SUCCESS";
      const idempotencyKey =
        body.idempotencyKey ||
        `SANDBOX-${payment.transaction_ref}-${simulatedOutcome}`;

      const unsigned = {
        transactionRef: payment.transaction_ref,
        providerTxId: payment.provider_tx_id || `SIM-${Date.now()}`,
        amountXof: payment.amount_xof,
        status: simulatedOutcome,
        idempotencyKey,
      };

      const signature =
        body.tamperSignature === true
          ? "signature-frauduleuse-invalide"
          : provider.computeSignature(unsigned);

      const result = processPaymentWebhookNotification({
        ...unsigned,
        signature,
      });

      return NextResponse.json(result);
    }

    // Réception standard d'une notification Webhook Orange Money signée
    const payload: WebhookNotificationPayload = {
      transactionRef: String(body.transactionRef || ""),
      providerTxId: String(body.providerTxId || ""),
      amountXof: Number(body.amountXof || 0),
      status: body.status,
      idempotencyKey: String(body.idempotencyKey || ""),
      signature: String(body.signature || ""),
    };

    const result = processPaymentWebhookNotification(payload);
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Erreur de traitement de la notification de paiement.",
      },
      { status: 400 }
    );
  }
}
