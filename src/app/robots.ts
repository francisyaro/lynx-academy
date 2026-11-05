import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://academy.ehslynxafrik.com";

  return {
    rules: [
      {
        userAgent: "*",
        allow: [
          "/",
          "/formations",
          "/parcours-ohta",
          "/webinaires",
          "/bibliotheque",
          "/actualites",
          "/a-propos",
          "/contact",
        ],
        disallow: [
          "/admin",
          "/espace-apprenant",
          "/espace-formateur",
          "/api/",
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
