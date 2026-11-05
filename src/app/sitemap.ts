import type { MetadataRoute } from "next";
import { getPublicCourses } from "@/lib/services/platform";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://academy.ehslynxafrik.com";
  const courses = getPublicCourses();

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/formations",
    "/parcours-ohta",
    "/webinaires",
    "/bibliotheque",
    "/actualites",
    "/a-propos",
    "/contact",
    "/mentions-legales",
    "/politique-confidentialite",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  const courseRoutes: MetadataRoute.Sitemap = courses.map((c) => ({
    url: `${baseUrl}/formations/${c.slug}`,
    lastModified: new Date(c.updated_at),
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  return [...staticRoutes, ...courseRoutes];
}
