import crypto from "crypto";
import type { Payment, PaymentStatus } from "@/types/database";

export interface InitPaymentInput {
  orderId: string;
  orderReference: string;
  amountXof: number;
  customerPhone: string;
  customerEmail: string;
}

export interface InitPaymentResult {
  transactionRef: string;
  providerTxId: string;
  providerMode: "sandbox" | "production";
  status: PaymentStatus;
  instructionsOrUrl: string;
}

export interface WebhookNotificationPayload {
  transactionRef: string;
  providerTxId: string;
  amountXof: number;
  status: "SUCCESS" | "FAILED" | "CANCELLED" | "EXPIRED";
  idempotencyKey: string;
  signature: string;
}

export interface PaymentProvider {
  readonly name: "orange_money_bf";
  readonly mode: "sandbox" | "production";
  initTransaction(input: InitPaymentInput): Promise<InitPaymentResult>;
  verifySignature(payload: Omit<WebhookNotificationPayload, "signature">, signature: string): boolean;
  computeSignature(payload: Omit<WebhookNotificationPayload, "signature">): string;
}

function getWebhookSecret(): string {
  return (
    process.env.ORANGE_MONEY_WEBHOOK_SECRET ||
    "secret-verification-signature-webhook-om"
  );
}

export class OrangeMoneyBurkinaProvider implements PaymentProvider {
  public readonly name = "orange_money_bf" as const;
  public readonly mode: "sandbox" | "production";

  constructor() {
    this.mode =
      process.env.PAYMENT_PROVIDER_MODE === "production"
        ? "production"
        : "sandbox";
  }

  public async initTransaction(
    input: InitPaymentInput
  ): Promise<InitPaymentResult> {
    if (input.amountXof <= 0 || !Number.isInteger(input.amountXof)) {
      throw new Error("Montant XOF invalide pour l'initialisation Orange Money.");
    }

    const transactionRef = `OMBF-${Date.now()}-${Math.random()
      .toString(36)
      .substring(2, 7)
      .toUpperCase()}`;
    const providerTxId = `TX-${crypto.randomUUID().slice(0, 12).toUpperCase()}`;

    if (this.mode === "production") {
      const apiBase = process.env.ORANGE_MONEY_API_BASE_URL;
      const merchantKey = process.env.ORANGE_MONEY_MERCHANT_KEY;
      if (!apiBase || !merchantKey) {
        throw new Error(
          "Configuration Orange Money Production incomplète : veuillez renseigner ORANGE_MONEY_API_BASE_URL et ORANGE_MONEY_MERCHANT_KEY."
        );
      }
      return {
        transactionRef,
        providerTxId,
        providerMode: "production",
        status: "pending",
        instructionsOrUrl: `Initialisation officielle Orange Money Burkina Faso (${input.amountXof} FCFA). Confirmez la transaction sur votre téléphone (${input.customerPhone}) selon le mécanisme officiel Orange Money. Ne saisissez jamais votre code PIN secret sur ce site.`,
      };
    }

    // Mode Sandbox / Simulation clairement identifié pour le développement et les tests
    return {
      transactionRef,
      providerTxId,
      providerMode: "sandbox",
      status: "pending",
      instructionsOrUrl: `[ENVIRONNEMENT DE TEST / SIMULATION SANDBOX — AUCUN DÉBIT RÉEL] Transaction ${transactionRef} de ${input.amountXof} FCFA initialisée pour le numéro ${input.customerPhone}. En production, l'apprenant valide le paiement directement via le canal officiel Orange Money Burkina Faso sans jamais communiquer son code PIN secret à la plateforme.`,
    };
  }

  public computeSignature(
    payload: Omit<WebhookNotificationPayload, "signature">
  ): string {
    const raw = `${payload.transactionRef}|${payload.providerTxId}|${payload.amountXof}|${payload.status}|${payload.idempotencyKey}`;
    return crypto
      .createHmac("sha256", getWebhookSecret())
      .update(raw)
      .digest("hex");
  }

  public verifySignature(
    payload: Omit<WebhookNotificationPayload, "signature">,
    signature: string
  ): boolean {
    if (!signature) return false;
    const expected = this.computeSignature(payload);
    try {
      return crypto.timingSafeEqual(
        Buffer.from(expected, "utf-8"),
        Buffer.from(signature, "utf-8")
      );
    } catch {
      return false;
    }
  }
}

export function getPaymentProvider(): PaymentProvider {
  return new OrangeMoneyBurkinaProvider();
}

export function canUserAccessPaymentDetails(
  payment: Payment,
  userId: string,
  role: string
): boolean {
  return role === "admin" || payment.user_id === userId;
}
