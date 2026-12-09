import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ShieldAlert } from "lucide-react";
import { getCurrentUser } from "@/lib/auth/session";
import { getDb } from "@/lib/db/store";
import {
  getAdminDashboardMetrics,
  sanitizePublicProfile,
} from "@/lib/services/platform";
import { AdminBackOfficeView } from "@/components/admin/AdminBackOfficeView";

export default async function AdminPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/connexion?returnTo=/admin");
  }

  if (user.role !== "admin") {
    return (
      <div className="max-w-xl mx-auto px-4 py-16">
        <div className="bg-white rounded-3xl border border-red-200 p-8 text-center space-y-4">
          <ShieldAlert className="w-12 h-12 text-red-600 mx-auto" />
          <h1 className="text-xl font-extrabold text-slate-900">
            Accès strictement réservé aux Administrateurs
          </h1>
          <p className="text-sm text-slate-600">
            Votre compte ({user.email}) ne possède pas les privilèges
            d&apos;administration requis.
          </p>
          <Link
            href="/espace-apprenant"
            className="inline-block px-5 py-2.5 rounded-xl text-xs font-bold bg-[#5b21b6] text-white"
          >
            Retour à mon espace personnel
          </Link>
        </div>
      </div>
    );
  }

  const db = getDb();
  const metrics = getAdminDashboardMetrics();
  const safeProfiles = db.profiles.map((p) => sanitizePublicProfile(p));

  return (
    <AdminBackOfficeView
      metrics={metrics}
      courses={db.courses}
      sessions={db.course_sessions}
      instructors={db.instructors}
      instructorApplications={db.instructor_applications || []}
      learners={safeProfiles}
      enrollments={db.enrollments}
      payments={db.payments}
      webinars={db.webinars}
      libraryResources={db.library_resources}
      newsPosts={db.news_posts}
      siteSettings={db.site_settings}
      auditLogs={db.audit_logs}
    />
  );
}
