import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://tanvir.cloud/sitemap.xml",
    host: "https://tanvir.cloud",
  };
}
