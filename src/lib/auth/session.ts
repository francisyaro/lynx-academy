import crypto from "crypto";
import { cookies } from "next/headers";
import { getUserById } from "@/lib/services/platform";
import type { Profile } from "@/types/database";

const SESSION_COOKIE_NAME = "lynx_academy_session";

function getSecret(): string {
  return (
    process.env.SESSION_SECRET ||
    "lynx-academy-ehs-lynx-afrik-secret-key-2026-secure"
  );
}

export function createSessionToken(userId: string): string {
  const payload = Buffer.from(
    JSON.stringify({ userId, iat: Date.now() }),
    "utf-8"
  ).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string): string | null {
  try {
    const [payload, sig] = token.split(".");
    if (!payload || !sig) return null;
    const expectedSig = crypto
      .createHmac("sha256", getSecret())
      .update(payload)
      .digest("base64url");
    if (
      !crypto.timingSafeEqual(
        Buffer.from(sig, "utf-8"),
        Buffer.from(expectedSig, "utf-8")
      )
    ) {
      return null;
    }
    const decoded = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf-8")
    ) as { userId?: string };
    return decoded.userId || null;
  } catch {
    return null;
  }
}

export async function getCurrentUser(): Promise<Omit<
  Profile,
  "password_hash"
> | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (!token) return null;
    const userId = verifySessionToken(token);
    if (!userId) return null;
    return getUserById(userId);
  } catch {
    return null;
  }
}

export { SESSION_COOKIE_NAME };
