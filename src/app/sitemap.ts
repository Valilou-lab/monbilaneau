import type { MetadataRoute } from "next";
import { SITE } from "@/config/site";

/** Add each new content page here as it is built. */
const PATHS = ["/", "/partenaires", "/mentions-legales", "/politique-de-confidentialite"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({ url: `${SITE.url}${path === "/" ? "" : path}`, changeFrequency: "monthly" }));
}
