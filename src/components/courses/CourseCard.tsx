import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Calendar,
  Globe,
  Layers,
} from "lucide-react";
import { formatDateFR, formatXOF } from "@/lib/utils/format";
import type { Course, CourseSession } from "@/types/database";

interface CourseCardProps {
  course: Course;
  nextSession?: CourseSession;
}

export function CourseCard({ course, nextSession }: CourseCardProps) {
  const trackBadge =
    course.ohta_track_type === "core_mandatory"
      ? {
          label: "Obligatoire ICertOHTA",
          classes: "bg-violet-100 text-[#5b21b6] border-violet-200",
        }
      : course.ohta_track_type === "intermediate_optional"
        ? {
            label: "Optionnel ICertOHTA",
            classes: "bg-cyan-50 text-cyan-800 border-cyan-200",
          }
        : course.ohta_track_type === "foundation"
          ? {
              label: "Fondamental OHTA",
              classes: "bg-emerald-50 text-emerald-800 border-emerald-200",
            }
          : null;

  return (
    <article className="group bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-lg hover:border-violet-300 transition-all flex flex-col overflow-hidden">
      {/* En-tête visuel de la carte */}
      <div className="relative h-44 bg-gradient-to-br from-[#2e1065] via-[#4c1d95] to-[#1e3a8a] p-5 flex flex-col justify-between overflow-hidden">
        <div className="absolute -right-6 -bottom-6 opacity-15 pointer-events-none">
          <img
            src={course.cover_image_url || "/images/favicon-lynxacademy-grand.fw.png"}
            alt=""
            className="w-40 h-40 object-contain"
          />
        </div>

        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-extrabold tracking-wider bg-cyan-400 text-slate-950 shadow-sm">
            {course.code}
          </span>
          <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold bg-white/15 text-white backdrop-blur-sm">
            {course.modality}
          </span>
        </div>

        <div className="relative z-10">
          <p className="text-xs font-medium text-cyan-300 mb-1">
            {course.category_name}
          </p>
          <h3 className="text-lg font-bold text-white leading-snug line-clamp-2 group-hover:text-cyan-200 transition-colors">
            {course.title}
          </h3>
        </div>
      </div>

      {/* Corps de la carte */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-3">
          {trackBadge && (
            <div>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-semibold border ${trackBadge.classes}`}
              >
                <Award className="w-3.5 h-3.5" />
                {trackBadge.label}
              </span>
            </div>
          )}

          <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed">
            {course.subtitle}
          </p>

          <div className="pt-2 grid grid-cols-2 gap-2 text-xs text-slate-600 border-t border-slate-100">
            <div className="flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#5b21b6]" />
              <span>Niveau : <strong>{course.level}</strong></span>
            </div>
            <div className="flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-cyan-600" />
              <span>{course.language}</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-slate-500 bg-slate-50 px-3 py-2 rounded-xl">
            <Calendar className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
            <span className="truncate">
              {nextSession?.start_date
                ? `Prochaine session : ${formatDateFR(nextSession.start_date)}`
                : "Sessions programmables sur calendrier"}
            </span>
          </div>
        </div>

        {/* Pied de carte : Tarif & CTA Découvrir */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
          <div>
            <span className="block text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
              Tarif officiel
            </span>
            <span className="text-lg font-extrabold text-[#4c1d95]">
              {formatXOF(course.price_xof, course.is_free)}
            </span>
          </div>

          <Link
            href={`/formations/${course.slug}`}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#5b21b6] text-white hover:bg-[#4c1d95] transition shadow-sm"
          >
            Découvrir
            <ArrowRight className="w-4 h-4 text-cyan-300" />
          </Link>
        </div>
      </div>
    </article>
  );
}
