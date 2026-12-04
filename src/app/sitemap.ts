import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { siteConfig } from "@/config/site";

const routes = [
  "/",
  "/about",
  "/research",
  "/projects",
  "/teaching",
  "/reports",
  "/cv",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = siteConfig.siteUrl;
  if (!siteUrl) return [];

  const pages = routes.map((route) => ({
    url: new URL(route, siteUrl).toString(),
    changeFrequency: "monthly" as const,
    priority: route === "/" ? 1 : 0.7,
  }));

  const projectPages = projects.map((project) => ({
    url: new URL(`/projects/${project.slug}`, siteUrl).toString(),
    changeFrequency: "monthly" as const,
    priority: project.featured ? 0.8 : 0.6,
  }));

  return [...pages, ...projectPages];
}
