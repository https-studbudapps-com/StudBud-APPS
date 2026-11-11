'use client'

import { useCallback, useEffect, useRef, useSyncExternalStore } from 'react'
import { ArrowLeft, ArrowRight, ArrowUp, ChevronsUpDown, Search } from 'lucide-react'
import { AutocadElectrical } from './autocad-electrical'
import { Habits } from './habits'
import { ElectricalMath } from './electrical-math'
import { StudyQuestions } from './study-questions'
import { TextbookGuide } from './textbook-guide'
import { ResidentialWiring } from './residential-wiring'
import { CecReference } from './cec-reference'
import { OhmsLaw } from './ohms-law'
import { ResistorCode } from './resistor-code'
import { SeriesParallel } from './series-parallel'
import { AcCircuits } from './ac-circuits'
import { FormulaSheet } from './formula-sheet'
import { InstallApp } from './install-app'
import { SymbolsReference } from './symbols-reference'
import { ResistorSymbol } from './symbols'
import { ToolNav, toolHref } from './tool-nav'
import { ToolSearch, type ToolSearchHandle } from './tool-search'
import { SectionTabs } from './section-tabs'
import { TOOL_GROUPS, TOOLS, getTool, type ToolId } from '@/lib/tools'

const COMPONENTS: Record<Exclude<ToolId, 'textbook'>, () => React.ReactNode> = {
  ohms: OhmsLaw,
  math: ElectricalMath,
  resistor: ResistorCode,
  networks: SeriesParallel,
  ac: AcCircuits,
  residential: ResidentialWiring,
  cec: CecReference,
  formulas: FormulaSheet,
  symbols: SymbolsReference,
  autocad: AutocadElectrical,
  questions: StudyQuestions,
  habits: Habits,
}

function subscribeToHash(callback: () => void) {
  window.addEventListener('hashchange', callback)
  return () => window.removeEventListener('hashchange', callback)
}

function readHash() {
  return window.location.hash.replace(/^#\/?/, '')
}

export function AppShell() {
  const hash = useSyncExternalStore(subscribeToHash, readHash, () => '')
  const tool = getTool(hash)
  const searchRef = useRef<ToolSearchHandle>(null)
  const toolRef = useRef<HTMLDivElement>(null)

  const navigate = useCallback((id: ToolId) => {
    window.location.hash = toolHref(id)
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [tool.id])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        searchRef.current?.open()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const index = TOOLS.findIndex((t) => t.id === tool.id)
  const prev = index > 0 ? TOOLS[index - 1] : null
  const next = index < TOOLS.length - 1 ? TOOLS[index + 1] : null
  const group = TOOL_GROUPS.find((g) => g.id === tool.group)
  const ToolSymbol = tool.symbol

  return (
    <div className="min-h-dvh bg-background">
      <header className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-4 md:px-6">
          <a
            href={toolHref('ohms')}
            className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
          >
            <ResistorSymbol className="size-8" strokeWidth={2} />
            <span className="sr-only">Electrical Engineering ToolKit home</span>
          </a>
          <div className="flex min-w-0 flex-1 flex-col">
            <p className="text-pretty text-lg font-semibold leading-tight tracking-tight">
              Electrical Engineering ToolKit
              <sup className="ml-0.5 align-super text-[10px] font-medium">
                <abbr title="Trademark" className="no-underline">
                  {'™'}
                </abbr>
              </sup>
            </p>
            <span className="text-xs text-primary-foreground/80">
            {`© ${new Date().getFullYear()} Big Mac Quack Apps. All rights reserved.`}
  </span>
  </div>
          <button
            type="button"
            onClick={() => searchRef.current?.open()}
            className="hidden shrink-0 items-center gap-3 rounded-lg border border-primary-foreground/20 bg-primary-foreground/10 px-3 py-2 text-sm text-primary-foreground/80 transition-colors hover:bg-primary-foreground/15 md:flex"
          >
            <Search aria-hidden="true" className="size-4" />
            <span>Find a tool</span>
            <kbd className="rounded border border-primary-foreground/25 px-1.5 font-mono text-[11px]">{'Ctrl K'}</kbd>
          </button>
          <InstallApp />
        </div>
      </header>

      <div className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur md:hidden">
        <button
          type="button"
          onClick={() => searchRef.current?.open()}
          aria-label={`Current tool: ${tool.label}. Change tool`}
          className="flex w-full items-center gap-3 px-4 py-2.5 text-left"
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-md border bg-card text-primary">
            <ToolSymbol className="size-6" />
          </span>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{group?.label}</span>
            <span className="truncate text-sm font-semibold">{tool.label}</span>
          </span>
          <span className="flex items-center gap-1 rounded-md border bg-card px-2.5 py-1.5 text-xs font-medium">
            Tools
            <ChevronsUpDown aria-hidden="true" className="size-3.5" />
          </span>
        </button>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 md:flex-row md:gap-10 md:px-6 md:py-10">
        <aside className="hidden md:sticky md:top-6 md:block md:max-h-[calc(100dvh-3rem)] md:w-64 md:shrink-0 md:self-start md:overflow-y-auto md:pb-6">
          <ToolNav active={tool.id} />
        </aside>

        {/* suppressHydrationWarning: password-manager extensions (e.g. Proton Pass) inject data-* attributes on form containers before hydration */}
        <main className="min-w-0 flex-1" suppressHydrationWarning>
          <div className="mb-6 flex items-stretch overflow-hidden rounded-xl border bg-card">
            <div className="hidden w-24 shrink-0 items-center justify-center border-r bg-background text-primary [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:8px_8px] sm:flex">
              <ToolSymbol className="size-14" />
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-1 p-4 md:p-5">
              <nav aria-label="Breadcrumb" className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                <ol className="flex flex-wrap items-center gap-1.5">
                  <li>{group?.label}</li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page" className="text-foreground">
                    {tool.label}
                  </li>
                </ol>
              </nav>
              <h1 className="text-2xl font-semibold tracking-tight text-balance md:text-3xl">
                {'title' in tool ? tool.title : tool.label}
              </h1>
              <p className="text-pretty text-muted-foreground">{'subtitle' in tool ? tool.subtitle : tool.blurb}</p>
            </div>
          </div>

            <SectionTabs key={tool.id} toolId={tool.id} containerRef={toolRef} />

            <div ref={toolRef}>
              <ActiveTool id={tool.id} onOpenTool={navigate} />
            </div>


          <nav aria-label="Previous and next tool" className="mt-10 grid grid-cols-2 gap-3 border-t pt-6">
            {prev ? <PagerLink tool={prev} direction="prev" /> : <span />}
            {next ? <PagerLink tool={next} direction="next" /> : <span />}
          </nav>
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ArrowUp aria-hidden="true" className="size-4" />
              Back to Top
            </button>
          </div>
        </main>
      </div>

      <footer className="border-t">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs leading-relaxed text-muted-foreground md:px-6">
          <p>
            {'A study companion for EET students. Always verify results against your course notes and lab instructions.'}
          </p>
          <p className="font-medium text-foreground">
            {`© ${new Date().getFullYear()} Big Mac Quack Apps. All rights reserved.`}
          </p>
          <p>
            {
              'Electrical Engineering ToolKit™ and its logo are trademarks of Big Mac Quack Apps. No part of this application may be copied, reproduced or redistributed without written permission. Other product names, such as AutoCAD® Electrical, are trademarks of their respective owners.'
            }
          </p>
        </div>
      </footer>

      <ToolSearch ref={searchRef} active={tool.id} onSelect={navigate} />
    </div>
  )
}

function ActiveTool({ id, onOpenTool }: { id: ToolId; onOpenTool: (id: ToolId) => void }) {
  if (id === 'textbook') return <TextbookGuide onOpenTool={onOpenTool} />
  const Component = COMPONENTS[id]
  return <Component />
}

function PagerLink({ tool, direction }: { tool: (typeof TOOLS)[number]; direction: 'prev' | 'next' }) {
  const Symbol = tool.symbol
  const isNext = direction === 'next'
  return (
    <a
      href={toolHref(tool.id)}
      className={`group flex min-w-0 items-center gap-3 rounded-xl border bg-card p-3 transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:p-4 ${isNext ? 'flex-row-reverse text-right' : ''}`}
    >
      {isNext ? (
        <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground group-hover:text-primary" />
      ) : (
        <ArrowLeft aria-hidden="true" className="size-4 shrink-0 text-muted-foreground group-hover:text-primary" />
      )}
      <Symbol className="hidden size-7 shrink-0 text-primary sm:block" />
      <span className="flex min-w-0 flex-col">
        <span className="text-xs text-muted-foreground">{isNext ? 'Next' : 'Previous'}</span>
        <span className="truncate text-sm font-medium">{tool.label}</span>
      </span>
    </a>
  )
}
