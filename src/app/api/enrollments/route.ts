import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/session";
import {
  initiateCourseEnrollment,
  registerForWebinar,
  retryPaymentForOrder,
} from "@/lib/services/platform";

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { error: "Veuillez vous connecter ou créer un compte pour continuer." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const type = body.type as "course" | "webinar" | "retry_payment";

    if (type === "retry_payment") {
      const payment = retryPaymentForOrder({
        userId: user.id,
        orderId: String(body.orderId || ""),
        customerPhone: body.customerPhone
          ? String(body.customerPhone)
          : undefined,
      });
      return NextResponse.json({ payment });
    }

    if (type === "webinar") {
      const result = registerForWebinar({
        userId: user.id,
        webinarId: String(body.webinarId || ""),
        customerPhone: body.customerPhone
          ? String(body.customerPhone)
          : undefined,
      });
      return NextResponse.json(result);
    }

    const result = initiateCourseEnrollment({
      userId: user.id,
      courseId: String(body.courseId || ""),
      sessionId: body.sessionId ? String(body.sessionId) : undefined,
      customerPhone: body.customerPhone
        ? String(body.customerPhone)
        : undefined,
    });
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Erreur lors de l'inscription." },
      { status: 400 }
    );
  }
}
