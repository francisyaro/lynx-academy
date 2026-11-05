import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/session";
import {
  markLessonCompleted,
  submitInternalQuizAttempt,
} from "@/lib/services/platform";

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { error: "Authentification requise." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const action = body.action as "complete_lesson" | "submit_quiz";

    if (action === "complete_lesson") {
      const enrollment = markLessonCompleted({
        userId: user.id,
        courseId: String(body.courseId || ""),
        lessonId: String(body.lessonId || ""),
      });
      return NextResponse.json({ enrollment });
    }

    if (action === "submit_quiz") {
      const attempt = submitInternalQuizAttempt({
        userId: user.id,
        courseId: String(body.courseId || ""),
        answers: (body.answers as Record<string, number>) || {},
      });
      return NextResponse.json({ attempt });
    }

    return NextResponse.json({ error: "Action LMS inconnue." }, { status: 400 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Erreur LMS." },
      { status: 400 }
    );
  }
}
