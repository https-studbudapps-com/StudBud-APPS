'use client'

import { useState } from 'react'
import { AutocadElectrical } from './autocad-electrical'
import { Activity, ArrowUp, BookOpen, CircuitBoard, DraftingCompass, GraduationCap, House, ListChecks, Palette, Scale, ScrollText, Sigma, Waves, Zap } from 'lucide-react'
import { Habits } from './habits'
import { ElectricalMath } from './electrical-math'
import { StudyQuestions } from './study-questions'
import { TextbookGuide } from './textbook-guide'
import { ResidentialWiring } from './residential-wiring'
import { CecReference } from './cec-reference'
import { cn } from '@/lib/utils'
import { OhmsLaw } from './ohms-law'
import { ResistorCode } from './resistor-code'
import { SeriesParallel } from './series-parallel'
import { AcCircuits } from './ac-circuits'
import { FormulaSheet } from './formula-sheet'
import { InstallApp } from './install-app'

const TOOLS = [
  { id: 'ohms', label: "Ohm's Law", blurb: 'Solve V, I, R and P', icon: Zap, Component: OhmsLaw },
  { id: 'math', label: 'Electrical Math', blurb: 'Scientific calc, phasors, dB', title: "Marc Rousseau's Electrical Math", subtitle: 'Educational reference only. Do NOT rely on AI.', icon: Sigma, Component: ElectricalMath },
  { id: 'resistor', label: 'Colour Code', blurb: 'Decode resistor bands', icon: Palette, Component: ResistorCode },
  { id: 'networks', label: 'Series & Parallel', blurb: 'R, C and L equivalents', icon: CircuitBoard, Component: SeriesParallel },
  { id: 'ac', label: 'AC & Power', blurb: 'Reactance, τ, 3-phase', icon: Waves, Component: AcCircuits },
  { id: 'residential', label: 'Residential Wiring', blurb: 'Service load, box fill, Vd', icon: House, Component: ResidentialWiring },
  { id: 'cec', label: 'CEC Reference', blurb: 'Canadian Electrical Code', icon: ScrollText, Component: CecReference },
  { id: 'formulas', label: 'Formula Sheet', blurb: 'Searchable reference', icon: BookOpen, Component: FormulaSheet },
  { id: 'textbook', label: 'Delmar Study Guide', blurb: 'Standard Textbook, Cdn. Ed.', icon: GraduationCap, Component: null },
  { id: 'autocad', label: 'AutoCAD Electrical 2027', blurb: 'Quick guide and shortcut keys for the 2027 release', icon: DraftingCompass, Component: AutocadElectrical },
  { id: 'habits', label: 'Good & Bad Habits', blurb: 'Safety, lab, math and study habits', icon: Scale, Component: Habits },
  { id: 'questions', label: 'Study Questions', blurb: 'Practice quiz for each course', icon: ListChecks, Component: StudyQuestions },
] as const

type ToolId = (typeof TOOLS)[number]['id']

export function AppShell() {
  const [active, setActive] = useState<ToolId>('ohms')
  const tool = TOOLS.find((t) => t.id === active) ?? TOOLS[0]
  const ActiveTool = tool.Component

  return (
    <div id="top" className="min-h-dvh scroll-mt-0 bg-background">
      <header className="border-b bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-4 md:px-6">
          <div className="flex size-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
            <Activity aria-hidden="true" className="size-5" />
          </div>
          <div className="flex min-w-0 flex-col">
            <h1 className="text-pretty text-lg font-semibold leading-tight tracking-tight">
              Electrical Engineering ToolKit
              <sup className="ml-0.5 align-super text-[10px] font-medium">
                <abbr title="Trademark" className="no-underline">
                  {'™'}
                </abbr>
              </sup>
            </h1>
            <span className="text-xs text-primary-foreground/80">Designed by Brad MacINTYRE</span>
            <small className="mt-1 text-[11px] leading-snug text-primary-foreground/60">
              For electrical understanding only. Always reference your course professors.
            </small>
          </div>
          <InstallApp />
        </div>
      </header>

      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 md:flex-row md:gap-8 md:px-6 md:py-10">
        <nav aria-label="Tools" className="md:w-60 md:shrink-0">
          <div role="tablist" aria-orientation="vertical" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-col md:overflow-visible md:px-0">
            {TOOLS.map((t) => {
              const Icon = t.icon
              const selected = t.id === active
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  id={`tab-${t.id}`}
                  aria-selected={selected}
                  aria-controls="tool-panel"
                  onClick={() => setActive(t.id)}
                  className={cn(
                    'flex shrink-0 items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors',
                    selected ? 'border-primary bg-card shadow-sm' : 'border-transparent hover:bg-muted',
                  )}
                >
                  <span
                    className={cn(
                      'flex size-8 shrink-0 items-center justify-center rounded-md',
                      selected ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground',
                    )}
                  >
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <span className="flex flex-col">
                    <span className="whitespace-nowrap text-sm font-medium">{t.label}</span>
                    <span className="hidden text-xs text-muted-foreground md:block">{t.blurb}</span>
                  </span>
                </button>
              )
            })}
          </div>
        </nav>

        <main id="tool-panel" role="tabpanel" aria-labelledby={`tab-${tool.id}`} className="min-w-0 flex-1">
          <div className="mb-6">
            <h1 className="text-2xl font-semibold tracking-tight text-balance md:text-3xl">{'title' in tool ? tool.title : tool.label}</h1>
            <p className="mt-1 text-muted-foreground">{'subtitle' in tool ? tool.subtitle : tool.blurb}</p>
          </div>
          {ActiveTool ? <ActiveTool /> : <TextbookGuide onOpenTool={setActive} />}
          <div className="mt-10 flex justify-center border-t pt-6">
            <a
              href="#top"
              className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ArrowUp aria-hidden="true" className="size-4" />
              Back to Top
            </a>
          </div>
        </main>
      </div>

      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs leading-relaxed text-muted-foreground md:px-6">
          <p>
            {'A study companion for EET students. Always verify results against your course notes and lab instructions.'}
          </p>
          <p className="font-medium text-foreground">
            {`© ${new Date().getFullYear()} Brad MacINTYRE. All rights reserved.`}
          </p>
          <p>
            {
              'Electrical Engineering ToolKit™ and its logo are trademarks of Brad MacINTYRE. No part of this application may be copied, reproduced or redistributed without written permission. Other product names, such as AutoCAD® Electrical, are trademarks of their respective owners.'
            }
          </p>
        </div>
      </footer>
    </div>
  )
}
