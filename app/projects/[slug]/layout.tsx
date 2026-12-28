import React from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { caseStudies } from "@/lib/case-studies"
import { projects } from "@/lib/projects"

type Params = { params: Promise<{ slug: string }> }

const findProject = (slug: string) =>
  caseStudies.some((cs) => cs.slug === slug)
    ? projects.find((p) => p.caseStudySlug === slug)
    : undefined

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = findProject((await params).slug)
  if (!project) return {}
  return { title: project.title, description: project.caseStudyBlurb }
}

export default async function ProjectLayout({ params, children }: Params & { children: React.ReactNode }) {
  if (!findProject((await params).slug)) notFound()
  return children
}
