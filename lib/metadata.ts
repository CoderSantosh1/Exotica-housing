import type { Metadata } from "next";
import { projects } from "@/lib/data/projects";

/** Page metadata for a project page, from its data entry. */
export function projectMetadata(slug: string): Metadata {
  const p = projects[slug];
  return { title: p.title, description: p.description, alternates: { canonical: `/${slug}` } };
}
