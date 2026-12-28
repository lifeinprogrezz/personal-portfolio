import type { MetadataRoute } from "next"
import { projects } from "@/lib/projects"
import { caseStudies } from "@/lib/case-studies"

const SITE = "https://www.lifeinprogrezz.com"

// Only the case studies that a card opens
export default function sitemap(): MetadataRoute.Sitemap {
  const cases = projects.filter(
    (p) => p.hasFullCaseStudy !== false && caseStudies.some((cs) => cs.slug === p.caseStudySlug)
  )
  const tabs = ["", "/projects", "/about"].map((path) => ({ url: `${SITE}${path}` }))
  return [...tabs, ...cases.map((p) => ({ url: `${SITE}/projects/${p.caseStudySlug}` }))]
}
