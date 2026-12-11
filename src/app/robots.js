import { siteData } from "@/data/siteData";

export const dynamic = "force-static";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", siteData.siteUrl).toString(),
  };
}