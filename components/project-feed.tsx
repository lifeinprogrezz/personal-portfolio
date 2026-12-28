"use client"

import type React from "react"
import { useState, useEffect, useRef, useCallback } from "react"
import { projects, Project } from "@/lib/projects"
import { motion, AnimatePresence, frame, cancelFrame, cubicBezier } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"


// One curve and one duration for the whole expand gesture: card, columns and scroll move together
const easeInOutCubic = [0.6, 0, 0.2, 1] as const
const EXPAND_DURATION = 0.95
const expandTransition = { duration: EXPAND_DURATION, ease: easeInOutCubic }

// Fixed dimensions for stable layout - no resizing ever (DESKTOP ONLY)
const COLLAPSED_HEIGHT = 465
const EXPANDED_HEIGHT = 671
const EXPANDED_MARGIN = 32

// Enter or Space opens a card, like a click
function openWithKeyboard(e: React.KeyboardEvent, open: () => void) {
  if (e.target !== e.currentTarget || (e.key !== "Enter" && e.key !== " ")) return
  e.preventDefault()
  // Any key stops the centering, so this one must not reach the window
  e.stopPropagation()
  open()
}

// Sub-components that use hooks (useLanguage) - extracted to avoid conditional hook calls
function ExpandedYearProduct({ project, isExpanded, animationComplete }: { project: Project; isExpanded: boolean; animationComplete: boolean }) {
  const { language } = useLanguage()
  const productTypeTranslation = translations.productTypes[project.productType as keyof typeof translations.productTypes]
  const translatedProductType = productTypeTranslation ? productTypeTranslation[language] : project.productType

  return (
    <>
      <motion.div
        className="overflow-hidden"
        animate={{
          opacity: isExpanded && animationComplete ? 1 : 0,
          height: isExpanded ? "auto" : 0,
          marginBottom: isExpanded ? "1rem" : 0,
        }}
        transition={{ duration: 0.5, ease: easeInOutCubic }}
      >
        <p className="text-xs text-muted-foreground tracking-wider mb-1">{translations.projectFeed.year[language]}</p>
        <p className="text-sm font-medium text-foreground">{project.year}</p>
      </motion.div>
      <motion.div
        className="overflow-hidden"
        animate={{
          opacity: isExpanded && animationComplete ? 1 : 0,
          height: isExpanded ? "auto" : 0,
        }}
        transition={{ duration: 0.5, ease: easeInOutCubic, delay: 0.05 }}
      >
        <p className="text-xs text-muted-foreground tracking-wider mb-1">{translations.projectFeed.product[language]}</p>
        <p className="text-sm font-medium text-foreground">{translatedProductType}</p>
      </motion.div>
    </>
  )
}

function ExpandedRightContent({ project, animationComplete }: { project: Project; animationComplete: boolean }) {
  const { language } = useLanguage()
  const blurbTranslation = translations.projectBlurbs[project.id as keyof typeof translations.projectBlurbs]
  const translatedBlurb = blurbTranslation ? blurbTranslation[language] : project.caseStudyBlurb

  return (
    <>
      <motion.p
        className="text-sm text-muted-foreground leading-relaxed mb-5"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: animationComplete ? 1 : 0, y: animationComplete ? 0 : 8 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
      >
        {translatedBlurb}
      </motion.p>

      {/* Full Case Study CTA */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: animationComplete ? 1 : 0, y: animationComplete ? 0 : 8 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
      >
        {project.link && project.hasFullCaseStudy === false ? (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="block w-full text-center py-2.5 text-xs tracking-wider text-background bg-foreground hover:opacity-80 transition-opacity cursor-pointer mb-5"
          >
            {translations.projectFeed[project.linkIsPost ? "openPost" : "openLink"][language]}
          </a>
        ) : project.hasFullCaseStudy === false ? (
          <div className="block w-full text-center py-2.5 text-xs tracking-wider text-background bg-foreground mb-5">
            {translations.projectFeed.noCaseStudy[language]}
          </div>
        ) : (
          <Link
            href={`/projects/${project.caseStudySlug}`}
            onClick={(e) => {
              e.stopPropagation()
              try {
                sessionStorage.setItem("portfolio-scroll-y", String(window.scrollY))
              } catch {}
            }}
            className="block w-full text-center py-2.5 text-xs tracking-wider text-background bg-foreground hover:opacity-80 transition-opacity cursor-pointer mb-5"
          >
            {translations.projectFeed.fullCaseStudy[language]}
          </Link>
        )}
      </motion.div>

      {/* Stats with separator lines */}
      <motion.div
        className="flex flex-col"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: animationComplete ? 1 : 0, y: animationComplete ? 0 : 8 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
      >
        {project.caseStudyStats.map((stat, i) => {
          const statLabelTranslation = translations.projectStatLabels[stat.label as keyof typeof translations.projectStatLabels]
          const translatedLabel = statLabelTranslation ? statLabelTranslation[language] : stat.label
          return (
            <div key={i} className={`py-2.5 ${i < project.caseStudyStats.length - 1 ? "border-b border-border" : ""} ${i === 0 ? "border-t border-border" : ""}`}>
              <span className="text-sm font-semibold text-foreground">{stat.value}</span>
              <span className="text-xs tracking-wider text-muted-foreground ml-2">{translatedLabel}</span>
            </div>
          )
        })}
      </motion.div>
    </>
  )
}

// =============================================
// MOBILE EXPANDED CONTENT (stacked below image)
// =============================================
function MobileExpandedContent({ project, animationComplete }: { project: Project; animationComplete: boolean }) {
  const { language } = useLanguage()
  const blurbTranslation = translations.projectBlurbs[project.id as keyof typeof translations.projectBlurbs]
  const translatedBlurb = blurbTranslation ? blurbTranslation[language] : project.caseStudyBlurb
  const productTypeTranslation = translations.productTypes[project.productType as keyof typeof translations.productTypes]
  const translatedProductType = productTypeTranslation ? productTypeTranslation[language] : project.productType

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.4, ease: easeInOutCubic }}
      className="overflow-hidden"
    >
      <div className="px-4 pt-4 pb-5">
        {/* Year + Product type row */}
        <motion.div
          className="flex gap-6 mb-4"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: animationComplete ? 1 : 0, y: animationComplete ? 0 : 6 }}
          transition={{ duration: 0.3, delay: 0.05 }}
        >
          <div>
            <p className="text-xs text-muted-foreground tracking-wider mb-0.5">{translations.projectFeed.year[language]}</p>
            <p className="text-sm font-medium text-foreground">{project.year}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground tracking-wider mb-0.5">{translations.projectFeed.product[language]}</p>
            <p className="text-sm font-medium text-foreground">{translatedProductType}</p>
          </div>
        </motion.div>

        {/* Blurb */}
        <motion.p
          className="text-sm text-muted-foreground leading-relaxed mb-4"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: animationComplete ? 1 : 0, y: animationComplete ? 0 : 6 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          {translatedBlurb}
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: animationComplete ? 1 : 0, y: animationComplete ? 0 : 6 }}
          transition={{ duration: 0.3, delay: 0.15 }}
        >
          {project.link && project.hasFullCaseStudy === false ? (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="block w-full text-center py-3 text-xs tracking-wider text-background bg-foreground hover:opacity-80 transition-opacity cursor-pointer mb-4"
          >
            {translations.projectFeed[project.linkIsPost ? "openPost" : "openLink"][language]}
          </a>
        ) : project.hasFullCaseStudy === false ? (
            <div className="block w-full text-center py-3 text-xs tracking-wider text-background bg-foreground mb-4">
            {translations.projectFeed.noCaseStudy[language]}
          </div>
          ) : (
            <Link
              href={`/projects/${project.caseStudySlug}`}
              onClick={(e) => {
                e.stopPropagation()
                try {
                  sessionStorage.setItem("portfolio-scroll-y", String(window.scrollY))
                } catch {}
              }}
              className="block w-full text-center py-3 text-xs tracking-wider text-background bg-foreground hover:opacity-80 transition-opacity cursor-pointer mb-4"
            >
              {translations.projectFeed.fullCaseStudy[language]}
            </Link>
          )}
        </motion.div>

        {/* Stats */}
        <motion.div
          className="flex flex-col"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: animationComplete ? 1 : 0, y: animationComplete ? 0 : 6 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          {project.caseStudyStats.map((stat, i) => {
            const statLabelTranslation = translations.projectStatLabels[stat.label as keyof typeof translations.projectStatLabels]
            const translatedLabel = statLabelTranslation ? statLabelTranslation[language] : stat.label
            return (
              <div key={i} className={`py-2.5 ${i < project.caseStudyStats.length - 1 ? "border-b border-border" : ""} ${i === 0 ? "border-t border-border" : ""}`}>
                <span className="text-sm font-semibold text-foreground">{stat.value}</span>
                <span className="text-xs tracking-wider text-muted-foreground ml-2">{translatedLabel}</span>
              </div>
            )
          })}
        </motion.div>
      </div>
    </motion.div>
  )
}

// startOpen: cards take their full height at once, to land on the right one after a case study
export function ProjectFeed({ category, startOpen = false }: { category: Project["category"]; startOpen?: boolean }) {
  // Use a Set to track multiple expanded projects simultaneously
  const [expandedProjectIds, setExpandedProjectIds] = useState<Set<string>>(new Set())
  const [visibleProjects, setVisibleProjects] = useState<Project[]>(() => projects.filter((p) => p.category === category))
  const observerRef = useRef<HTMLDivElement>(null)

  // Infinite scroll - duplicate projects when reaching the end
  const loadMore = useCallback(() => {
    setVisibleProjects((prev) => [...prev, ...projects.filter((p) => p.category === category)])
  }, [category])

  // Intersection observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadMore()
        }
      },
      { threshold: 0.1 }
    )

    if (observerRef.current) {
      observer.observe(observerRef.current)
    }

    return () => observer.disconnect()
  }, [loadMore])

  // Handle collapsing projects when they scroll completely out of view (desktop only)
  const handleOutOfView = useCallback((projectId: string) => {
    setExpandedProjectIds(prev => {
      if (prev.has(projectId)) {
        const newSet = new Set(prev)
        newSet.delete(projectId)
        return newSet
      }
      return prev
    })
  }, [])

  // Carry the card to the middle of the screen while it grows. Each frame reads where the card
  // really is, so nothing that changes height above it can make the page jump.
  const stopCenteringRef = useRef<() => void>(() => {})
  useEffect(() => () => stopCenteringRef.current(), [])

  const centerWhileExpanding = (element: HTMLDivElement) => {
    stopCenteringRef.current()

    const ease = cubicBezier(...easeInOutCubic)
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const duration = reduceMotion ? 0 : EXPAND_DURATION * 1000
    const cardCenter = () => {
      const rect = element.getBoundingClientRect()
      return rect.top + rect.height / 2
    }
    const startCenter = cardCenter()
    // The first card cannot go lower than the top of the page allows
    const finalPageCenter = element.getBoundingClientRect().top + window.scrollY + EXPANDED_MARGIN + EXPANDED_HEIGHT / 2
    const endCenter = Math.min(window.innerHeight / 2, finalPageCenter)
    const startTime = performance.now()
    const root = document.documentElement
    root.style.overflowAnchor = "none"

    let stillFrames = 0
    const step = () => {
      const progress = duration ? Math.min((performance.now() - startTime) / duration, 1) : 1
      const wanted = startCenter + (endCenter - startCenter) * ease(progress)
      const correction = cardCenter() - wanted
      window.scrollBy({ top: correction, behavior: "instant" as ScrollBehavior })
      // An open card above may still be closing: hold the center until the page is still
      if (progress === 1) stillFrames = Math.abs(correction) < 1 ? stillFrames + 1 : 0
      if (stillFrames > 15 || performance.now() - startTime > duration + 2000) stop()
    }
    const stop = () => {
      cancelFrame(step)
      root.style.overflowAnchor = ""
      window.removeEventListener("wheel", stop)
      window.removeEventListener("touchstart", stop)
      window.removeEventListener("keydown", stop)
    }
    // The visitor always wins over the animation
    window.addEventListener("wheel", stop, { passive: true })
    window.addEventListener("touchstart", stop, { passive: true })
    window.addEventListener("keydown", stop)
    stopCenteringRef.current = stop
    frame.postRender(step, true)
  }

  // Desktop click handler
  const handleProjectClick = (projectId: string, element: HTMLDivElement | null, isCurrentlyExpanded: boolean) => {
    if (isCurrentlyExpanded) {
      return
    }
    
    setExpandedProjectIds(prev => {
      const newSet = new Set(prev)
      newSet.add(projectId)
      return newSet
    })
    
    if (element) centerWhileExpanding(element)
  }

  // Mobile tap handler - toggle expand/collapse
  const handleMobileProjectTap = (projectId: string) => {
    setExpandedProjectIds(prev => {
      const newSet = new Set(prev)
      if (newSet.has(projectId)) {
        newSet.delete(projectId)
      } else {
        newSet.add(projectId)
      }
      return newSet
    })
  }

  return (
    <>
      <div className="min-h-screen pt-16 lg:pt-24">
        <div className="w-full">
          {visibleProjects.map((project, index) => {
            const uniqueId = `${project.id}-${index}`
            const isExpanded = expandedProjectIds.has(uniqueId)
            return (
              <ProjectItem
                key={uniqueId}
                project={project}
                uniqueId={uniqueId}
                isExpanded={isExpanded}
                onProjectClick={handleProjectClick}
                onMobileProjectTap={handleMobileProjectTap}
                onOutOfView={handleOutOfView}
                index={index}
                startOpen={startOpen}
              />
            )
          })}

          {/* Load more trigger */}
          <div ref={observerRef} className="h-4" />
        </div>
      </div>
    </>
  )
}

interface ProjectItemProps {
  project: Project
  uniqueId: string
  isExpanded: boolean
  onProjectClick: (projectId: string, element: HTMLDivElement | null, isCurrentlyExpanded: boolean) => void
  onMobileProjectTap: (projectId: string) => void
  onOutOfView: (projectId: string) => void
  index: number
  startOpen: boolean
}

function ProjectItem({ project, uniqueId, isExpanded, onProjectClick, onMobileProjectTap, onOutOfView, index, startOpen }: ProjectItemProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [animationComplete, setAnimationComplete] = useState(false)
  const itemRef = useRef<HTMLDivElement>(null)
  const isInViewportRef = useRef(true)

  // Observer to detect when expanded project scrolls completely out of view (desktop)
  useEffect(() => {
    if (!isExpanded || !itemRef.current) return
    // Only apply auto-collapse on desktop
    const isDesktop = window.innerWidth >= 1024
    if (!isDesktop) return

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry.isIntersecting && isInViewportRef.current) {
          isInViewportRef.current = false
          onOutOfView(uniqueId)
        } else if (entry.isIntersecting) {
          isInViewportRef.current = true
        }
      },
      { 
        rootMargin: "-100px 0px -100px 0px",
        threshold: 0 
      }
    )

    observer.observe(itemRef.current)
    return () => observer.disconnect()
  }, [isExpanded, uniqueId, onOutOfView])

  // Desktop click handler with visibility gating
  const handleClick = () => {
    if (!itemRef.current) {
      onProjectClick(uniqueId, itemRef.current, isExpanded)
      return
    }
    
    const rect = itemRef.current.getBoundingClientRect()
    const viewportHeight = window.innerHeight
    const isBelowCenter = rect.top > viewportHeight / 2
    
    if (isBelowCenter && !isExpanded) {
      const visibleHeight = Math.max(0, viewportHeight - rect.top)
      const visibilityPercentage = visibleHeight / rect.height
      if (visibilityPercentage < 0.4) {
        return
      }
    }
    
    onProjectClick(uniqueId, itemRef.current, isExpanded)
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1, rootMargin: "50px" }
    )

    if (itemRef.current) {
      observer.observe(itemRef.current)
    }

    return () => observer.disconnect()
  }, [])

  // Reset animation state when collapsed
  useEffect(() => {
    if (!isExpanded) {
      setAnimationComplete(false)
    }
  }, [isExpanded])

  // Set animation complete after expansion animation finishes
  useEffect(() => {
    if (isExpanded) {
      const timer = setTimeout(() => {
        setAnimationComplete(true)
      }, 700)
      return () => clearTimeout(timer)
    }
  }, [isExpanded])

  const logoFilter = project.id === "equilibre-finance" 
    ? "brightness(1.4) contrast(1.1)" 
    : project.id === "hermes-defi" 
      ? "saturate(1.5) contrast(1.15)" 
      : "none"

  return (
    <div ref={itemRef}>
      {/* ============================================= */}
      {/* MOBILE LAYOUT (< lg) - vertical stacked card  */}
      {/* ============================================= */}
      <motion.div
        className="lg:hidden"
        initial={{ opacity: 0, y: 30 }}
        animate={{ 
          opacity: isVisible ? 1 : 0, 
          y: isVisible ? 0 : 30,
        }}
        transition={{ 
          opacity: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: (index % 4) * 0.06 },
          y: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: (index % 4) * 0.06 },
        }}
      >
        <div 
          className="mb-6 cursor-pointer"
          onClick={() => onMobileProjectTap(uniqueId)}
        >
          {/* Solid brand color block - full width */}
          <div 
            className="relative w-full overflow-hidden"
            style={{ backgroundColor: project.brandColor, aspectRatio: "4/3" }}
          />

          {/* Metadata row below image */}
          <div
            className="flex items-center gap-3 px-4 py-3"
            role="button"
            tabIndex={0}
            aria-expanded={isExpanded}
            onKeyDown={(e) => openWithKeyboard(e, () => onMobileProjectTap(uniqueId))}
          >
            {/* Logo */}
            <div 
              className="relative w-9 h-9 flex-shrink-0 overflow-hidden rounded-lg shadow-sm"
              style={{ backgroundColor: !project.logo ? project.brandColor : undefined }}
            >
              <Image
                src={project.logo || "/placeholder.svg"}
                alt={`${project.title} logo`}
                fill
                className="object-cover"
                sizes="36px"
                style={{ 
                  filter: logoFilter,
                  objectPosition: project.id === "baile-das-piranhas" ? "center 55%" : "center center"
                }}
              />
            </div>

            {/* Title + role */}
            <div className="flex-1 min-w-0">
              <h2 className="text-base font-medium text-foreground truncate">{project.title}</h2>
              <p className="text-xs text-muted-foreground tracking-widest">{project.location}</p>
            </div>

            {/* Expand indicator */}
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className="text-muted-foreground flex-shrink-0"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m6 9 6 6 6-6"/>
              </svg>
            </motion.div>
          </div>

          {/* Expanded content (blurb + stats + CTA) */}
          <AnimatePresence>
            {isExpanded && (
              <MobileExpandedContent project={project} animationComplete={animationComplete} />
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* ============================================= */}
      {/* DESKTOP LAYOUT (>= lg) - 3-column horizontal  */}
      {/* ============================================= */}
      <motion.div
        className="hidden lg:block w-full overflow-x-hidden"
        initial={{ opacity: 0, y: 40, ...(startOpen && { height: COLLAPSED_HEIGHT, marginBottom: 56 }) }}
        animate={{ 
          opacity: isVisible ? 1 : 0, 
          y: isVisible ? 0 : 40,
          height: isExpanded ? EXPANDED_HEIGHT : COLLAPSED_HEIGHT,
          marginTop: isExpanded ? EXPANDED_MARGIN : 0,
          marginBottom: isExpanded ? EXPANDED_MARGIN : 56,
        }}
        transition={{ 
          opacity: { duration: 0.95, ease: [0.16, 1, 0.3, 1], delay: (index % 4) * 0.08 },
          y: { duration: 0.95, ease: [0.16, 1, 0.3, 1], delay: (index % 4) * 0.08 },
          height: expandTransition,
          marginTop: expandTransition,
          marginBottom: expandTransition,
        }}
      >
        {/* Main container with 3-column layout */}
        <div 
          className={`cursor-pointer transition-all duration-500 ${!isExpanded ? "hover:translate-x-1" : ""}`}
          style={!isExpanded ? { boxShadow: "inset 0 0 0 0 transparent" } : undefined}
          onMouseEnter={(e) => { if (!isExpanded) e.currentTarget.style.boxShadow = `inset 2px 0 0 0 ${project.brandColor}` }}
          onMouseLeave={(e) => { if (!isExpanded) e.currentTarget.style.boxShadow = "inset 0 0 0 0 transparent" }}
          onClick={handleClick}
          // Once open it holds links, so it stops being a button
          role={isExpanded ? undefined : "button"}
          tabIndex={isExpanded ? -1 : 0}
          aria-label={isExpanded ? undefined : project.title}
          onKeyDown={(e) => openWithKeyboard(e, () => onProjectClick(uniqueId, itemRef.current, isExpanded))}
        >
          <div className="flex items-start justify-center">
            {/* LEFT COLUMN - Metadata */}
            <motion.div 
              className="flex-shrink-0 pt-4 flex flex-col"
              animate={{
                width: isExpanded ? "260px" : "180px",
                paddingRight: isExpanded ? "0px" : "32px",
                alignItems: isExpanded ? "flex-start" : "flex-end",
              }}
              transition={expandTransition}
            >
              {/* Logo */}
              <motion.div
                className="mb-3 relative overflow-hidden rounded-lg shadow-sm"
                style={{ backgroundColor: !project.logo ? project.brandColor : undefined }}
                animate={{
                  width: isExpanded ? 48 : 44,
                  height: isExpanded ? 48 : 44,
                }}
                transition={expandTransition}
              >
                <Image
                  src={project.logo || "/placeholder.svg"}
                  alt={`${project.title} logo`}
                  fill
                  className="object-cover"
                  sizes="48px"
                  style={{ 
                    filter: logoFilter,
                    objectPosition: project.id === "baile-das-piranhas" ? "center 55%" : "center center"
                  }}
                />
              </motion.div>

              {/* Title */}
              <motion.h2
                className={`font-medium text-foreground mb-1 ${isExpanded ? "whitespace-nowrap text-left" : "text-right"}`}
                style={{ width: "100%" }}
                initial={false}
                animate={{
                  fontSize: isExpanded ? "1.25rem" : "1.125rem",
                }}
                transition={expandTransition}
              >
                {project.title}
              </motion.h2>

              {/* Role/Location */}
              <motion.p
                className="text-xs text-muted-foreground tracking-widest"
                animate={{
                  marginBottom: isExpanded ? "2rem" : "0rem",
                }}
                transition={expandTransition}
              >
                {project.location}
              </motion.p>

              {/* Year + Product (expanded only) */}
              <ExpandedYearProduct project={project} isExpanded={isExpanded} animationComplete={animationComplete} />
            </motion.div>

            {/* CENTER COLUMN - Solid brand color block */}
            <motion.div
              className="flex-shrink-0 overflow-hidden relative"
              // Leave room for the two 260px side columns on small laptops
              style={{ backgroundColor: project.brandColor, maxWidth: isExpanded ? "calc(100vw - 540px)" : undefined }}
              animate={{
                width: isExpanded ? 825 : 550,
                aspectRatio: "4/3",
              }}
              transition={expandTransition}
            />

            {/* RIGHT COLUMN - Case study blurb, stats, CTA (only visible when expanded) */}
            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  className="flex-shrink-0 pl-10 pr-6 pt-6 flex flex-col"
                  style={{ width: "260px" }}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ 
                    opacity: animationComplete ? 1 : 0, 
                    x: animationComplete ? 0 : 30 
                  }}
                  exit={{ opacity: 0, x: 30 }}
                  transition={{ duration: 0.6, ease: easeInOutCubic }}
                >
                  <ExpandedRightContent project={project} animationComplete={animationComplete} />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Right spacer (only when collapsed) */}
            {!isExpanded && (
              <div className="flex-shrink-0" style={{ width: "180px" }} />
            )}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
