import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/session";
import { getDb, saveDb } from "@/lib/db/store";
import {
  adminCreateCourseSession,
  adminCreateLibraryResource,
  adminCreateNewsPost,
  adminCreateOrUpdateCourse,
  adminCreateWebinar,
  adminRecordOfficialOhtaResult,
  adminUpdateInstructor,
  adminUpdateInstructorApplicationStatus,
  adminUpdateSiteSettings,
  recordAuditLog,
} from "@/lib/services/platform";

export async function GET(request: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ error: "Accès réservé aux administrateurs." }, { status: 403 });
  }

  const { searchParams } = new URL(request.url);
  const exportType = searchParams.get("export");
  const db = getDb();

  if (exportType === "learners_csv") {
    const header = "ID,Prenom,Nom,Email,Telephone,Organisation,Role,DateCreation\n";
    const rows = db.profiles
      .map(
        (p) =>
          `"${p.id}","${p.first_name}","${p.last_name}","${p.email}","${p.phone || ""}","${p.organization || ""}","${p.role}","${p.created_at}"`
      )
      .join("\n");
    return new NextResponse(header + rows, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="apprenants-lynx-academy.csv"',
      },
    });
  }

  if (exportType === "payments_csv") {
    const header =
      "ReferenceTransaction,CommandeID,MontantXOF,Statut,Mode,Telephone,DateConfirmation\n";
    const rows = db.payments
      .map(
        (p) =>
          `"${p.transaction_ref}","${p.order_id}",${p.amount_xof},"${p.status}","${p.provider_mode}","${p.payer_phone || ""}","${p.confirmed_at || ""}"`
      )
      .join("\n");
    return new NextResponse(header + rows, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="paiements-lynx-academy.csv"',
      },
    });
  }

  return NextResponse.json({ ok: true });
}

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user || (user.role !== "admin" && user.role !== "instructor")) {
      return NextResponse.json(
        { error: "Accès non autorisé." },
        { status: 403 }
      );
    }

    const body = await request.json();
    const action = body.action as string;

    if (action === "upsert_course") {
      const course = adminCreateOrUpdateCourse(user, {
        id: body.id ? String(body.id) : undefined,
        code: String(body.code || ""),
        title: String(body.title || ""),
        subtitle: String(body.subtitle || ""),
        description: String(body.description || ""),
        category_name: String(
          body.category_name || "Hygiène du travail (Filière OHTA)"
        ),
        level: body.level || "Intermédiaire",
        modality: body.modality || "Hybride",
        duration_label: body.duration_label
          ? String(body.duration_label)
          : undefined,
        price_xof: Number(body.price_xof ?? 150000),
        is_free: Boolean(body.is_free),
        is_ohta_module: Boolean(body.is_ohta_module),
        ohta_track_type: body.ohta_track_type || "none",
        certification_info: body.certification_info
          ? String(body.certification_info)
          : undefined,
        status: body.status || "published",
        is_featured: body.is_featured ?? true,
      });
      return NextResponse.json({ course });
    }

    if (action === "create_session") {
      const session = adminCreateCourseSession(user, {
        courseId: String(body.courseId || ""),
        label: String(body.label || ""),
        startDate: body.startDate ? String(body.startDate) : undefined,
        endDate: body.endDate ? String(body.endDate) : undefined,
        modality: body.modality || "Hybride",
        locationOrLink: body.locationOrLink
          ? String(body.locationOrLink)
          : undefined,
        maxSeats: body.maxSeats ? Number(body.maxSeats) : undefined,
        practicalInfo: body.practicalInfo
          ? String(body.practicalInfo)
          : undefined,
      });
      return NextResponse.json({ session });
    }

    if (action === "update_instructor") {
      const instructor = adminUpdateInstructor(
        user,
        String(body.instructorId || ""),
        {
          full_name: String(body.full_name || ""),
          title: String(body.title || ""),
          qualifications: String(body.qualifications || ""),
          short_bio: String(body.short_bio || ""),
          full_bio: String(body.full_bio || ""),
          photo_url: body.photo_url ? String(body.photo_url) : undefined,
          linkedin_url: body.linkedin_url ? String(body.linkedin_url) : undefined,
          email: body.email ? String(body.email) : undefined,
        }
      );
      return NextResponse.json({ instructor });
    }

    if (action === "update_site_settings") {
      const settings = adminUpdateSiteSettings(user, {
        hero_title: String(body.hero_title || ""),
        hero_subtitle: String(body.hero_subtitle || ""),
        institution_presentation: String(body.institution_presentation || ""),
        contact_address: String(body.contact_address || ""),
        contact_email: String(body.contact_email || ""),
        contact_phone_bf: String(body.contact_phone_bf || ""),
        contact_phone_int: String(body.contact_phone_int || ""),
      });
      return NextResponse.json({ settings });
    }

    if (action === "create_library_resource") {
      const resource = adminCreateLibraryResource(user, {
        title: String(body.title || ""),
        description: String(body.description || ""),
        category: String(body.category || "Hygiène Industrielle"),
        resource_type: body.resource_type || "Document PDF",
        author_or_organization: String(
          body.author_or_organization || "EHS LYNX AFRIK"
        ),
        access_level: body.access_level || "public",
        required_course_id: body.required_course_id
          ? String(body.required_course_id)
          : undefined,
        file_or_link_url: String(
          body.file_or_link_url || "/api/library/document"
        ),
        usage_rights: String(
          body.usage_rights || "Tous droits réservés EHS LYNX AFRIK"
        ),
      });
      return NextResponse.json({ resource });
    }

    if (action === "create_webinar") {
      const webinar = adminCreateWebinar(user, {
        title: String(body.title || ""),
        description: String(body.description || ""),
        topic: String(body.topic || "Hygiène Industrielle"),
        speaker_name: String(body.speaker_name || ""),
        speaker_title: String(body.speaker_title || ""),
        scheduled_at: body.scheduled_at ? String(body.scheduled_at) : undefined,
        duration_minutes: Number(body.duration_minutes || 90),
        max_capacity: body.max_capacity ? Number(body.max_capacity) : undefined,
        is_free: Boolean(body.is_free),
        price_xof: Number(body.price_xof || 0),
        zoom_meeting_url: String(body.zoom_meeting_url || "https://zoom.us/"),
      });
      return NextResponse.json({ webinar });
    }

    if (action === "create_news") {
      const post = adminCreateNewsPost(user, {
        title: String(body.title || ""),
        excerpt: String(body.excerpt || ""),
        content: String(body.content || ""),
        category: String(body.category || "Actualités"),
      });
      return NextResponse.json({ post });
    }

    if (action === "record_ohta_result") {
      const result = adminRecordOfficialOhtaResult({
        adminActor: user,
        userId: String(body.userId || ""),
        courseId: String(body.courseId || ""),
        examStatus: body.examStatus || "passed",
        officialCertRef: body.officialCertRef
          ? String(body.officialCertRef)
          : undefined,
      });
      return NextResponse.json(result);
    }

    if (action === "reconcile_payment") {
      if (user.role !== "admin") {
        return NextResponse.json({ error: "Accès refusé." }, { status: 403 });
      }
      const db = getDb();
      const payment = db.payments.find((p) => p.id === body.paymentId);
      if (!payment) {
        return NextResponse.json(
          { error: "Paiement introuvable." },
          { status: 404 }
        );
      }
      payment.reconciled_by = user.id;
      payment.reconciled_at = new Date().toISOString();
      saveDb(db);
      recordAuditLog({
        actor: user,
        action: "PAYMENT_RECONCILED",
        entityType: "payment",
        entityId: payment.id,
        details: { transaction_ref: payment.transaction_ref },
      });
      return NextResponse.json({ payment });
    }

    if (action === "review_instructor_application") {
      const updated = adminUpdateInstructorApplicationStatus(
        user,
        String(body.applicationId || ""),
        body.status,
        body.adminNotes ? String(body.adminNotes) : undefined
      );
      return NextResponse.json({ application: updated });
    }

    return NextResponse.json(
      { error: "Action d'administration non reconnue." },
      { status: 400 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Erreur lors de l'opération d'administration.",
      },
      { status: 400 }
    );
  }
}
