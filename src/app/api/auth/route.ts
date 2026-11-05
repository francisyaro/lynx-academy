import { NextResponse } from "next/server";
import {
  authenticateUser,
  registerLearnerAccount,
} from "@/lib/services/platform";
import {
  createSessionToken,
  getCurrentUser,
  SESSION_COOKIE_NAME,
} from "@/lib/auth/session";

export async function GET() {
  const user = await getCurrentUser();
  return NextResponse.json({ user });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const action = body.action as "login" | "register" | "logout";

    if (action === "logout") {
      const res = NextResponse.json({ ok: true });
      res.cookies.delete(SESSION_COOKIE_NAME);
      return res;
    }

    if (action === "register") {
      const { user, returnTo } = registerLearnerAccount({
        firstName: String(body.firstName || ""),
        lastName: String(body.lastName || ""),
        email: String(body.email || ""),
        password: String(body.password || ""),
        phone: body.phone ? String(body.phone) : undefined,
        organization: body.organization ? String(body.organization) : undefined,
        jobTitle: body.jobTitle ? String(body.jobTitle) : undefined,
        returnTo: body.returnTo ? String(body.returnTo) : undefined,
      });

      const token = createSessionToken(user.id);
      const res = NextResponse.json({ user, returnTo });
      res.cookies.set(SESSION_COOKIE_NAME, token, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
      return res;
    }

    if (action === "login") {
      const user = authenticateUser(
        String(body.email || ""),
        String(body.password || "")
      );
      const token = createSessionToken(user.id);
      const defaultRedirect =
        user.role === "admin"
          ? "/admin"
          : user.role === "instructor"
            ? "/espace-formateur"
            : "/espace-apprenant";
      const returnTo = body.returnTo ? String(body.returnTo) : defaultRedirect;

      const res = NextResponse.json({ user, returnTo });
      res.cookies.set(SESSION_COOKIE_NAME, token, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
      return res;
    }

    return NextResponse.json({ error: "Action non reconnue." }, { status: 400 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Erreur d'authentification." },
      { status: 400 }
    );
  }
}
