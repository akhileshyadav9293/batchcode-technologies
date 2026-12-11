import type { MetadataRoute } from "next";
import { siteData } from "@/data/siteData";

export const dynamic = "force-static";

const routes = ["", "/services", "/work", "/process", "/pricing", "/about", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: new URL(route, siteData.siteUrl).toString(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}