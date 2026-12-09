import { NextResponse } from "next/server";
import { z } from "zod";
import { submitInstructorApplication } from "@/lib/services/platform";

const applicationSchema = z.object({
  firstName: z.string().min(2, "Le prénom est obligatoire."),
  lastName: z.string().min(2, "Le nom est obligatoire."),
  email: z.string().email("Adresse e-mail invalide."),
  phone: z.string().min(6, "Numéro de téléphone obligatoire."),
  country: z.string().min(2, "Le pays est obligatoire."),
  city: z.string().optional(),
  linkedinUrl: z.string().optional(),
  cvOrPortfolioUrl: z.string().optional(),
  highestDegree: z.string().min(2, "Le diplôme le plus élevé est obligatoire."),
  certifications: z.string().optional(),
  yearsExperience: z.coerce.number().min(0).max(60),
  expertiseDomains: z
    .array(z.string())
    .min(1, "Sélectionnez au moins un domaine d'expertise."),
  targetPrograms: z.array(z.string()).default(["iCertOHTA"]),
  teachingExperience: z.string().min(5, "Décrivez votre expérience pédagogique."),
  motivation: z
    .string()
    .min(20, "Votre motivation doit contenir au moins 20 caractères."),
});

export async function POST(request: Request) {
  try {
    const raw = await request.json();
    const parsed = applicationSchema.safeParse(raw);
    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message || "Données du formulaire invalides.";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const application = submitInstructorApplication(parsed.data);
    return NextResponse.json({ application }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Erreur lors de l'envoi de votre candidature.",
      },
      { status: 400 }
    );
  }
}
