import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/session";
import { accessLibraryResourceFile } from "@/lib/services/platform";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const user = await getCurrentUser();
    const { resource, authorizedDownloadUrl } = accessLibraryResourceFile({
      resourceId: id,
      userId: user?.id,
    });

    const content = [
      "======================================================================",
      `LYNX ACADEMY — BIBLIOTHÈQUE NUMÉRIQUE D'EHS LYNX AFRIK`,
      "======================================================================",
      `Titre : ${resource.title}`,
      `Catégorie : ${resource.category} (${resource.resource_type})`,
      `Auteur / Organisme : ${resource.author_or_organization}`,
      `Niveau d'accès : ${resource.access_level}`,
      `Droits d'utilisation : ${resource.usage_rights}`,
      `Jeton d'accès temporaire vérifié : ${authorizedDownloadUrl}`,
      "----------------------------------------------------------------------",
      resource.description,
      "======================================================================",
    ].join("\n");

    return new NextResponse(content, {
      status: 200,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Content-Disposition": `inline; filename="${resource.slug}.txt"`,
      },
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Accès refusé à cette ressource documentaire.",
      },
      { status: 403 }
    );
  }
}
