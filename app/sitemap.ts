import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { areas } from "@/data/areas";
import { getAllColumns } from "@/lib/columns";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "/for-sellers",
    "/for-buyers",
    "/cases",
    "/area",
    "/faq",
    "/about",
    "/column",
    "/contact",
    "/privacy",
  ];

  const areaPaths = areas.map((a) => `/area/${a.slug}`);
  const columnPaths = getAllColumns().map((c) => `/column/${c.slug}`);

  const all = [...staticPaths, ...areaPaths, ...columnPaths];

  return all.map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
  }));
}
