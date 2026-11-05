import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Course, Enrollment } from "@/types/database";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatXOF(amount: number, isFree = false): string {
  if (isFree || amount === 0) {
    return "Gratuit";
  }
  const formatted = new Intl.NumberFormat("fr-FR", {
    maximumFractionDigits: 0,
  })
    .format(Math.round(amount))
    .replace(/\u202f/g, " ")
    .replace(/\u00a0/g, " ");
  return `${formatted} FCFA`;
}

export function formatDateFR(isoDate?: string, includeTime = false): string {
  if (!isoDate) {
    return "Date à programmer par l'administration";
  }
  try {
    const d = new Date(isoDate);
    if (Number.isNaN(d.getTime())) {
      return "Date à programmer par l'administration";
    }
    return new Intl.DateTimeFormat("fr-FR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      ...(includeTime ? { hour: "2-digit", minute: "2-digit" } : {}),
    }).format(d);
  } catch {
    return "Date à programmer par l'administration";
  }
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export interface ICertOhtaProgressSummary {
  mandatoryCodes: string[];
  optionalCodes: string[];
  foundationCodes: string[];
  passedMandatoryCodes: string[];
  passedOptionalCodes: string[];
  passedFoundationCodes: string[];
  enrolledCodes: string[];
  missingMandatoryCodes: string[];
  remainingOptionalCount: number;
  totalIntermediateCounted: number;
  requiredIntermediateTotal: 6;
  isEligibleForICertOHTA: boolean;
}

/**
 * Calcule rigoureusement la progression vers l'éligibilité ICertOHTA :
 * - 4 modules obligatoires : OHTA501, OHTA503, OHTA505, OHTA507
 * -Au moins 2 modules intermédiaires optionnels parmi : OHTA502, OHTA504, OHTA506
 * - OHTA201 est un module fondamental et NE DOIT JAMAIS être compté parmi les 6 modules intermédiaires exigés.
 */
export function computeICertOhtaEligibility(
  courses: Course[],
  userEnrollments: Enrollment[]
): ICertOhtaProgressSummary {
  const mandatoryCodes = ["OHTA501", "OHTA503", "OHTA505", "OHTA507"];
  const optionalCodes = ["OHTA502", "OHTA504", "OHTA506"];
  const foundationCodes = ["OHTA201"];

  const courseById = new Map(courses.map((c) => [c.id, c]));

  const passedCodes = new Set<string>();
  const enrolledCodes: string[] = [];

  for (const enrollment of userEnrollments) {
    if (enrollment.status === "cancelled" || enrollment.status === "pending_payment") {
      continue;
    }
    const course = courseById.get(enrollment.course_id);
    if (!course) continue;
    enrolledCodes.push(course.code);
    if (enrollment.ohta_exam_status === "passed") {
      passedCodes.add(course.code);
    }
  }

  const passedMandatoryCodes = mandatoryCodes.filter((code) =>
    passedCodes.has(code)
  );
  const passedOptionalCodes = optionalCodes.filter((code) =>
    passedCodes.has(code)
  );
  const passedFoundationCodes = foundationCodes.filter((code) =>
    passedCodes.has(code)
  );

  const missingMandatoryCodes = mandatoryCodes.filter(
    (code) => !passedCodes.has(code)
  );
  const countedOptional = Math.min(2, passedOptionalCodes.length);
  const remainingOptionalCount = Math.max(0, 2 - passedOptionalCodes.length);

  // OHTA201 est explicitement exclu du décompte des 6 modules intermédiaires
  const totalIntermediateCounted =
    passedMandatoryCodes.length + countedOptional;

  const isEligibleForICertOHTA =
    passedMandatoryCodes.length === 4 && passedOptionalCodes.length >= 2;

  return {
    mandatoryCodes,
    optionalCodes,
    foundationCodes,
    passedMandatoryCodes,
    passedOptionalCodes,
    passedFoundationCodes,
    enrolledCodes,
    missingMandatoryCodes,
    remainingOptionalCount,
    totalIntermediateCounted,
    requiredIntermediateTotal: 6,
    isEligibleForICertOHTA,
  };
}
