import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Lock } from "lucide-react";
import { getCurrentUser } from "@/lib/auth/session";
import { getAuthorizedCourseLearningContent } from "@/lib/services/platform";
import { CoursePlayerView } from "@/components/lms/CoursePlayerView";

interface CoursePlayerPageProps {
  params: Promise<{ slug: string }>;
}

export default async function CoursePlayerPage({
  params,
}: CoursePlayerPageProps) {
  const { slug } = await params;
  const user = await getCurrentUser();
  if (!user) {
    redirect(`/connexion?returnTo=${encodeURIComponent(`/espace-apprenant/cours/${slug}`)}`);
  }

  try {
    const data = getAuthorizedCourseLearningContent({
      userId: user.id,
      courseIdOrSlug: slug,
    });

    return (
      <CoursePlayerView
        course={data.course}
        enrollment={data.enrollment}
        chapters={data.chapters}
        quiz={data.quiz}
        attempts={data.attempts}
      />
    );
  } catch (err) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16">
        <div className="bg-white rounded-3xl border border-red-200 p-8 text-center space-y-4 shadow-sm">
          <Lock className="w-12 h-12 text-red-600 mx-auto" />
          <h1 className="text-xl font-extrabold text-slate-900">
            Contenu pédagogique protégé
          </h1>
          <p className="text-sm text-slate-600">
            {err instanceof Error
              ? err.message
              : "Vous devez disposer d'une inscription confirmée pour accéder à cette formation."}
          </p>
          <div className="pt-2 flex justify-center gap-3">
            <Link
              href={`/formations/${slug}`}
              className="px-5 py-2.5 rounded-xl text-xs font-extrabold bg-[#5b21b6] text-white"
            >
              S&apos;inscrire à cette formation
            </Link>
            <Link
              href="/espace-apprenant"
              className="px-5 py-2.5 rounded-xl text-xs font-bold border border-slate-300 text-slate-700"
            >
              Mon espace apprenant
            </Link>
          </div>
        </div>
      </div>
    );
  }
}
