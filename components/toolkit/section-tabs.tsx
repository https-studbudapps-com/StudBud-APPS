'use client'

import { useEffect, useRef, useState, type RefObject } from 'react'
import { cn } from '@/lib/utils'

type SectionLink = { id: string; title: string }

const GAP_BELOW_BAR = 16

function stickyOffset(nav: HTMLElement | null) {
  if (!nav) return 128
  const top = parseFloat(getComputedStyle(nav).top) || 0
  return top + nav.offsetHeight + GAP_BELOW_BAR
}

function findSections(container: HTMLElement, prefix: string): SectionLink[] {
  const headings = container.querySelectorAll<HTMLHeadingElement>('section > header > h3')
  const links: SectionLink[] = []
  headings.forEach((heading) => {
    const section = heading.closest('section')
    if (!section) return
    // Only top-level panels that are currently visible (skip panels nested in other panels or hidden tab content).
    if (section.parentElement?.closest('section')) return
    if (section.getClientRects().length === 0) return
    if (!section.id) section.id = `${prefix}-section-${links.length + 1}`
    links.push({ id: section.id, title: heading.textContent?.trim() ?? '' })
  })
  return links
}

export function SectionTabs({ toolId, containerRef }: { toolId: string; containerRef: RefObject<HTMLElement | null> }) {
  const [sections, setSections] = useState<SectionLink[]>([])
  const [activeId, setActiveId] = useState<string | null>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    let frame = 0
    let signature = ''

    const scan = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const next = findSections(container, toolId)
        const nextSignature = next.map((s) => `${s.id}:${s.title}`).join('|')
        if (nextSignature !== signature) {
          signature = nextSignature
          setSections(next)
        }
      })
    }

    scan()
    const observer = new MutationObserver(scan)
    observer.observe(container, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['hidden', 'data-state', 'class'],
    })
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [toolId, containerRef])

  useEffect(() => {
    if (sections.length < 2) return
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const offset = stickyOffset(navRef.current)
        let current = sections[0].id
        for (const { id } of sections) {
          const el = document.getElementById(id)
          if (el && el.getBoundingClientRect().top - offset - 8 <= 0) current = id
        }
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
        setActiveId(atBottom ? sections[sections.length - 1].id : current)
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      cancelAnimationFrame(frame)
    }
  }, [sections])

  useEffect(() => {
    const bar = barRef.current
    if (!bar || !activeId) return
    const tab = bar.querySelector<HTMLElement>(`[data-section="${activeId}"]`)
    if (!tab) return
    const left = tab.offsetLeft - bar.clientWidth / 2 + tab.clientWidth / 2
    bar.scrollTo({ left, behavior: 'smooth' })
  }, [activeId])

  if (sections.length < 2) return null

  const jumpTo = (id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    el.style.scrollMarginTop = `${stickyOffset(navRef.current)}px`
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
    setActiveId(id)
    const focusTarget = el.querySelector<HTMLElement>('header h3')
    if (focusTarget) {
      focusTarget.tabIndex = -1
      focusTarget.focus({ preventScroll: true })
    }
  }

  return (
    <nav
      ref={navRef}
      aria-label="Sections on this page"
      className="sticky top-14 z-10 -mx-4 mb-6 border-b bg-background/95 backdrop-blur md:top-0 md:mx-0 md:rounded-b-lg"
    >
      <div ref={barRef} className="flex gap-1 overflow-x-auto px-4 py-2 [scrollbar-width:none] md:px-0">
        {sections.map((section) => {
          const active = section.id === activeId
          return (
            <button
              key={section.id}
              type="button"
              data-section={section.id}
              onClick={() => jumpTo(section.id)}
              aria-current={active ? 'location' : undefined}
              className={cn(
                'shrink-0 rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors pointer-coarse:py-2.5',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                active
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
            >
              {section.title}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
