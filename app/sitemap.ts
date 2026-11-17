import type { MetadataRoute } from "next";
import {
  celinaFrontYardPage,
  celinaLandscapeDesignPage,
} from "./celina-seo-page-data";
import { lightingPages, lightingPath } from "./landscape-lighting/data";
import { locationPageList } from "./location-page-data";
import { serviceList } from "./service-data";
import { landscapeDesignPage } from "./seo-page-data";
import { absoluteUrl } from "./site-url";
import { waterRestrictionCitySlugs } from "./water-restrictions/water-restriction-data";

const lastModified = new Date("2026-11-16T00:00:00-06:00");

const christmasCitySlugs = [
  "prosper-tx",
  "frisco-tx",
  "celina-tx",
  "mckinney-tx",
  "the-colony-tx",
];

const prioritySeoPages = [
  {
    slug: landscapeDesignPage.slug,
    priority: 0.95,
  },
  ...locationPageList.map((page) => ({
    slug: page.slug,
    priority:
      page.slug === "north-dallas-landscaping"
        ? 0.96
        : page.slug === "prosper-tx"
          ? 0.95
          : 0.92,
  })),
];

const celinaSeoPages = [celinaFrontYardPage, celinaLandscapeDesignPage];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...lightingPages.map(page => ({ url: absoluteUrl(lightingPath(page)), lastModified: new Date("2026-10-17T00:00:00-05:00"), changeFrequency: "monthly" as const, priority: page.city ? 0.88 : 0.9 })),
    ...["about", "privacy"].map(slug => ({ url: absoluteUrl(`/${slug}`), lastModified: new Date("2026-10-11T00:00:00-05:00"), changeFrequency: "yearly" as const, priority: 0.5 })),
    {
      url: absoluteUrl("/"),
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: absoluteUrl("/contact"),
      lastModified,
      changeFrequency: "yearly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/christmas-lights"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.94,
    },
    ...christmasCitySlugs.map((slug) => ({
      url: absoluteUrl(`/christmas-lights/${slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.92,
    })),
    {
      url: absoluteUrl("/plan-my-yard"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.96,
    },
    ...prioritySeoPages.map((page) => ({
      url: absoluteUrl(`/${page.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: page.priority,
    })),
    ...celinaSeoPages.map((page) => ({
      url: absoluteUrl(`/${page.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...serviceList.filter(service => service.slug !== "landscape-lighting-prosper-tx").map((service) => ({
      url: absoluteUrl(`/${service.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    {
      url: absoluteUrl("/water-restrictions"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.82,
    },
    ...waterRestrictionCitySlugs.map((slug) => ({
      url: absoluteUrl(`/water-restrictions/${slug}`),
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.78,
    })),
  ];
}
