import React from "react";
import { Calendar, Clock, Lock, Users, Video } from "lucide-react";
import { getCurrentUser } from "@/lib/auth/session";
import { getDb } from "@/lib/db/store";
import { formatDateFR, formatXOF } from "@/lib/utils/format";
import { WebinarRegistrationButton } from "@/components/courses/WebinarRegistrationButton";

export default async function WebinairesPage() {
  const user = await getCurrentUser();
  const db = getDb();
  const webinars = db.webinars.filter((w) => w.status === "published");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="bg-gradient-to-r from-[#2e1065] via-[#4c1d95] to-[#1e3a8a] rounded-3xl p-8 sm:p-10 text-white space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-cyan-300 text-xs font-bold">
          <Video className="w-4 h-4" />
          Conférences Techniques &amp; Échanges Experts
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold">
          Webinaires en Hygiène Industrielle &amp; Hygiène Environnementale
        </h1>
        <p className="text-violet-100 max-w-3xl text-sm sm:text-base">
          Un espace dédié à la diffusion et à la vulgarisation des connaissances
          et des innovations en hygiène industrielle et environnementale.
          Chercheurs, professionnels, étudiants : venez partager vos recherches,
          votre savoir et votre savoir-faire, et contribuer à l&apos;information
          et à la formation de notre communauté.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {webinars.map((w) => {
          const existingReg = user
            ? db.webinar_registrations.find(
                (r) => r.user_id === user.id && r.webinar_id === w.id
              )
            : undefined;

          return (
            <article
              key={w.id}
              className="bg-white rounded-3xl border border-slate-200 p-7 shadow-sm flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-lg text-xs font-bold bg-violet-50 text-[#5b21b6]">
                    {w.topic}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-lg text-xs font-extrabold ${
                      w.is_free
                        ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                        : "bg-amber-50 text-amber-900 border border-amber-200"
                    }`}
                  >
                    {formatXOF(w.price_xof, w.is_free)}
                  </span>
                </div>

                <h2 className="text-xl font-extrabold text-slate-900 leading-snug">
                  {w.title}
                </h2>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {w.description}
                </p>

                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#5b21b6] shrink-0" />
                    <span>{formatDateFR(w.scheduled_at, true)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-cyan-600 shrink-0" />
                    <span>
                      Durée : {w.duration_minutes} min ({w.timezone})
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>
                      Intervenant : <strong>{w.speaker_name}</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-slate-500 shrink-0" />
                    <span>
                      {w.max_capacity
                        ? `Capacité : ${w.seats_taken} / ${w.max_capacity} inscrits`
                        : "Visioconférence Zoom protégée"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                <WebinarRegistrationButton
                  webinar={w}
                  user={user}
                  existingRegistration={existingReg}
                />
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
