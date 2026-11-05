"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  FileText,
  HelpCircle,
  PlayCircle,
} from "lucide-react";
import type {
  Chapter,
  Course,
  Enrollment,
  Quiz,
  QuizAttempt,
} from "@/types/database";

interface CoursePlayerViewProps {
  course: Course;
  enrollment: Enrollment;
  chapters: Chapter[];
  quiz?: Quiz;
  attempts: QuizAttempt[];
}

export function CoursePlayerView({
  course,
  enrollment,
  chapters,
  quiz,
  attempts,
}: CoursePlayerViewProps) {
  const router = useRouter();
  const allLessons = chapters.flatMap((ch) => ch.lessons);
  const [currentLessonId, setCurrentLessonId] = useState<string>(
    allLessons[0]?.id || ""
  );
  const [viewMode, setViewMode] = useState<"lesson" | "quiz">("lesson");
  const [completedIds, setCompletedIds] = useState<string[]>(
    enrollment.completed_lesson_ids
  );
  const [progress, setProgress] = useState<number>(enrollment.progress_percent);
  const [saving, setSaving] = useState(false);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizResult, setQuizResult] = useState<QuizAttempt | null>(
    attempts[attempts.length - 1] || null
  );
  const [quizError, setQuizError] = useState<string | null>(null);

  const currentIdx = allLessons.findIndex((l) => l.id === currentLessonId);
  const currentLesson = allLessons[currentIdx] || allLessons[0];

  async function handleCompleteLesson(lessonId: string) {
    setSaving(true);
    try {
      const res = await fetch("/api/lms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "complete_lesson",
          courseId: course.id,
          lessonId,
        }),
      });
      const data = await res.json();
      if (res.ok && data.enrollment) {
        setCompletedIds(data.enrollment.completed_lesson_ids);
        setProgress(data.enrollment.progress_percent);
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleSubmitQuiz(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setQuizError(null);
    try {
      const res = await fetch("/api/lms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "submit_quiz",
          courseId: course.id,
          answers: quizAnswers,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Erreur lors de la soumission du quiz.");
      }
      setQuizResult(data.attempt);
      router.refresh();
    } catch (err) {
      setQuizError(err instanceof Error ? err.message : "Erreur.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Barre supérieure du lecteur */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <Link
            href="/espace-apprenant"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5b21b6] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Retour à mon tableau de bord apprenant
          </Link>
          <h1 className="text-lg sm:text-xl font-extrabold text-slate-900">
            <span className="text-[#5b21b6] mr-2">[{course.code}]</span>
            {course.title}
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-40">
            <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Progression</span>
              <span className="text-emerald-700">{progress}%</span>
            </div>
            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-600 rounded-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Grille principale : Sommaire par chapitres (4) + Contenu de leçon ou Quiz (8) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Colonne latérale gauche : Navigation par chapitre */}
        <aside className="lg:col-span-4 bg-white rounded-3xl border border-slate-200 p-5 shadow-sm space-y-5">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-500">
            Sommaire pédagogique
          </h2>

          <div className="space-y-4">
            {chapters.map((ch) => (
              <div key={ch.id} className="space-y-2">
                <div className="text-xs font-bold text-[#4c1d95] bg-violet-50 px-3 py-1.5 rounded-lg">
                  {ch.title}
                </div>
                <div className="space-y-1">
                  {ch.lessons.map((lesson) => {
                    const isCompleted = completedIds.includes(lesson.id);
                    const isCurrent =
                      viewMode === "lesson" && currentLesson?.id === lesson.id;
                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => {
                          setViewMode("lesson");
                          setCurrentLessonId(lesson.id);
                        }}
                        className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between gap-2 transition cursor-pointer ${
                          isCurrent
                            ? "bg-[#5b21b6] text-white"
                            : "hover:bg-slate-50 text-slate-700"
                        }`}
                      >
                        <span className="flex items-center gap-2 truncate">
                          {isCompleted ? (
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 ${
                                isCurrent ? "text-cyan-300" : "text-emerald-600"
                              }`}
                            />
                          ) : (
                            <PlayCircle className="w-4 h-4 shrink-0 opacity-70" />
                          )}
                          <span className="truncate">{lesson.title}</span>
                        </span>
                        <span className="text-[10px] opacity-75 shrink-0">
                          {lesson.duration_minutes}m
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {quiz && (
            <div className="pt-4 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setViewMode("quiz")}
                className={`w-full px-4 py-3 rounded-xl text-xs font-extrabold flex items-center justify-between transition cursor-pointer ${
                  viewMode === "quiz"
                    ? "bg-cyan-600 text-white"
                    : "bg-cyan-50 text-cyan-900 border border-cyan-200 hover:bg-cyan-100"
                }`}
              >
                <span className="flex items-center gap-2">
                  <HelpCircle className="w-4 h-4" />
                  Quiz d&apos;évaluation interne
                </span>
                <Award className="w-4 h-4" />
              </button>
            </div>
          )}
        </aside>

        {/* Zone principale droite : Leçon ou Quiz */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          {viewMode === "lesson" && currentLesson ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <span className="text-xs font-bold text-[#5b21b6]">
                    Leçon {currentIdx + 1} sur {allLessons.length}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    {currentLesson.title}
                  </h2>
                </div>

                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleCompleteLesson(currentLesson.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                    completedIds.includes(currentLesson.id)
                      ? "bg-emerald-100 text-emerald-900 border border-emerald-300"
                      : "bg-[#5b21b6] text-white hover:bg-[#4c1d95]"
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {completedIds.includes(currentLesson.id)
                    ? "Leçon validée"
                    : saving
                      ? "Enregistrement..."
                      : "Marquer comme terminée"}
                </button>
              </div>

              {/* Support vidéo pédagogique simulé/intégré */}
              <div className="rounded-2xl bg-slate-950 text-white p-6 sm:p-8 flex flex-col items-center justify-center text-center space-y-3 border border-slate-800">
                <PlayCircle className="w-12 h-12 text-cyan-400" />
                <div className="text-sm font-bold">
                  Capsule vidéo pédagogique — {currentLesson.title}
                </div>
                <p className="text-xs text-slate-400 max-w-md">
                  Durée : {currentLesson.duration_minutes} minutes • Streaming
                  adaptatif sécurisé LYNX ACADEMY
                </p>
              </div>

              {/* Texte pédagogique structuré */}
              <div className="prose max-w-none space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line bg-slate-50/70 p-6 rounded-2xl border border-slate-200/80">
                {currentLesson.content_markdown}
              </div>

              {/* Exercice d'application */}
              {currentLesson.exercise_instructions && (
                <div className="p-5 rounded-2xl bg-violet-50 border border-violet-200 space-y-2">
                  <div className="text-xs font-extrabold uppercase text-[#5b21b6] flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4" />
                    Exercice pratique &amp; étude de cas
                  </div>
                  <p className="text-sm text-slate-800">
                    {currentLesson.exercise_instructions}
                  </p>
                </div>
              )}

              {/* Documents associés */}
              {currentLesson.resources.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase text-slate-500">
                    Supports et documents associés
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {currentLesson.resources.map((r, idx) => (
                      <Link
                        key={idx}
                        href="/bibliotheque"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-800 hover:bg-violet-100"
                      >
                        <FileText className="w-4 h-4 text-[#5b21b6]" />
                        {r.title} ({r.type})
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Boutons Précédent / Suivant */}
              <div className="pt-6 border-t border-slate-200 flex items-center justify-between">
                <button
                  type="button"
                  disabled={currentIdx <= 0}
                  onClick={() =>
                    currentIdx > 0 &&
                    setCurrentLessonId(allLessons[currentIdx - 1].id)
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold border border-slate-200 text-slate-700 disabled:opacity-40 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Leçon précédente
                </button>

                {currentIdx < allLessons.length - 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentLessonId(allLessons[currentIdx + 1].id)
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-[#5b21b6] text-white hover:bg-[#4c1d95] cursor-pointer"
                  >
                    Leçon suivante
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : quiz ? (
                  <button
                    type="button"
                    onClick={() => setViewMode("quiz")}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-cyan-600 text-white hover:bg-cyan-700 cursor-pointer"
                  >
                    Passer au Quiz de révision
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : null}
              </div>
            </>
          ) : quiz ? (
            <div className="space-y-6">
              <div className="border-b border-slate-200 pb-4 space-y-1">
                <span className="text-xs font-bold uppercase text-cyan-700">
                  Évaluation Formative Interne
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  {quiz.title}
                </h2>
                <p className="text-xs text-slate-600">
                  {quiz.description} • Seuil de réussite :{" "}
                  <strong>{quiz.passing_score_percent}%</strong> • Tentatives
                  max : <strong>{quiz.max_attempts}</strong>
                </p>
              </div>

              {quizError && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 font-semibold">
                  {quizError}
                </div>
              )}

              {quizResult && (
                <div
                  className={`p-5 rounded-2xl border ${
                    quizResult.passed
                      ? "bg-emerald-50 border-emerald-200 text-emerald-950"
                      : "bg-amber-50 border-amber-200 text-amber-950"
                  }`}
                >
                  <div className="text-sm font-extrabold">
                    Dernier score obtenu : {quizResult.score_percent}% —{" "}
                    {quizResult.passed
                      ? "Quiz interne réussi !"
                      : "Score inférieur au seuil requis"}
                  </div>
                  <p className="text-xs mt-1">
                    Rappel : Ce quiz interne évalue votre progression sur LYNX
                    ACADEMY et ne remplace pas l&apos;examen officiel OHTA.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmitQuiz} className="space-y-6">
                {quiz.questions.map((q, qIdx) => (
                  <div
                    key={q.id}
                    className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3"
                  >
                    <div className="text-sm font-bold text-slate-900">
                      Question {qIdx + 1} : {q.question}
                    </div>
                    <div className="space-y-2">
                      {q.options.map((opt, optIdx) => (
                        <label
                          key={optIdx}
                          className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-slate-200 cursor-pointer text-xs sm:text-sm text-slate-700 hover:border-violet-300"
                        >
                          <input
                            type="radio"
                            name={q.id}
                            required
                            checked={quizAnswers[q.id] === optIdx}
                            onChange={() =>
                              setQuizAnswers((prev) => ({
                                ...prev,
                                [q.id]: optIdx,
                              }))
                            }
                            className="mt-1"
                          />
                          <span>{opt}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}

                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-3.5 rounded-xl text-sm font-extrabold bg-[#5b21b6] text-white hover:bg-[#4c1d95] cursor-pointer"
                >
                  {saving
                    ? "Correction automatique..."
                    : "Soumettre mes réponses"}
                </button>
              </form>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
