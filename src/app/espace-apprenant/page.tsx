import React from "react";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import { getDb } from "@/lib/db/store";
import { getUserOhtaTrackStatus } from "@/lib/services/platform";
import { LearnerDashboardView } from "@/components/lms/LearnerDashboardView";

export default async function EspaceApprenantPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/connexion?returnTo=/espace-apprenant");
  }

  const db = getDb();
  const userEnrollments = db.enrollments
    .filter((e) => e.user_id === user.id)
    .map((enrollment) => {
      const course = db.courses.find((c) => c.id === enrollment.course_id);
      return course ? { enrollment, course } : null;
    })
    .filter(
      (item): item is { enrollment: (typeof db.enrollments)[0]; course: (typeof db.courses)[0] } =>
        item !== null
    );

  const webinarRegs = db.webinar_registrations
    .filter((r) => r.user_id === user.id)
    .map((registration) => {
      const webinar = db.webinars.find((w) => w.id === registration.webinar_id);
      return webinar ? { registration, webinar } : null;
    })
    .filter(
      (item): item is { registration: (typeof db.webinar_registrations)[0]; webinar: (typeof db.webinars)[0] } =>
        item !== null
    );

  const orders = db.orders.filter((o) => o.user_id === user.id);
  const payments = db.payments.filter((p) => p.user_id === user.id);
  const certificates = db.certificates.filter((c) => c.user_id === user.id);
  const notifications = db.notifications.filter((n) => n.user_id === user.id);
  const ohtaSummary = getUserOhtaTrackStatus(user.id);

  const activeCourseIds = new Set(
    userEnrollments
      .filter(
        (e) =>
          e.enrollment.status === "active" ||
          e.enrollment.status === "completed"
      )
      .map((e) => e.course.id)
  );

  const accessibleResources = db.library_resources.filter((res) => {
    if (res.access_level === "public" || res.access_level === "authenticated") {
      return true;
    }
    if (user.role === "admin") return true;
    if (res.access_level === "enrolled_course") {
      return (
        !res.required_course_id || activeCourseIds.has(res.required_course_id)
      );
    }
    return false;
  });

  return (
    <LearnerDashboardView
      user={user}
      enrollments={userEnrollments}
      webinarRegs={webinarRegs}
      orders={orders}
      payments={payments}
      certificates={certificates}
      notifications={notifications}
      ohtaSummary={ohtaSummary}
      libraryResources={accessibleResources}
    />
  );
}
