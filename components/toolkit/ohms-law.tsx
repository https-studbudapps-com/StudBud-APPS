'use client'

import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatEng, parseEng } from '@/lib/electrical'
import { EngInput, Formula, Panel, Readout } from './primitives'

type Key = 'V' | 'I' | 'R' | 'P'

function solve(v: Record<Key, number | null>): Record<Key, number | null> | null {
  const { V, I, R, P } = v
  if (V !== null && I !== null) return { V, I, R: V / I, P: V * I }
  if (V !== null && R !== null) return { V, I: V / R, R, P: (V * V) / R }
  if (V !== null && P !== null) return { V, I: P / V, R: (V * V) / P, P }
  if (I !== null && R !== null) return { V: I * R, I, R, P: I * I * R }
  if (I !== null && P !== null) return { V: P / I, I, R: P / (I * I), P }
  if (R !== null && P !== null) return { V: Math.sqrt(P * R), I: Math.sqrt(P / R), R, P }
  return null
}

const FIELDS: { key: Key; label: string; unit: string; placeholder: string }[] = [
  { key: 'V', label: 'Voltage', unit: 'V', placeholder: 'e.g. 12' },
  { key: 'I', label: 'Current', unit: 'A', placeholder: 'e.g. 250m' },
  { key: 'R', label: 'Resistance', unit: 'Ω', placeholder: 'e.g. 4.7k' },
  { key: 'P', label: 'Power', unit: 'W', placeholder: 'e.g. 0.5' },
]

export function OhmsLaw() {
  const [values, setValues] = useState<Record<Key, string>>({ V: '', I: '', R: '', P: '' })

  const parsed = Object.fromEntries(
    FIELDS.map(({ key }) => [key, values[key] ? parseEng(values[key]) : null]),
  ) as Record<Key, number | null>
  const filled = FIELDS.filter(({ key }) => parsed[key] !== null).map(({ key }) => key)
  const result = filled.length === 2 ? solve(parsed) : null

  return (
    <div className="flex flex-col gap-6">
      <Panel
        title="Ohm's Law & Power Solver"
        description="Enter any two values and the other two are solved. Engineering prefixes work: 4.7k, 250m, 10u, 1M."
      >
        {/* Password-manager extensions (e.g. Proton Pass) inject data-* attributes on input groups before hydration. */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2" suppressHydrationWarning>
          {FIELDS.map((f) => (
            <EngInput
              key={f.key}
              id={`ohm-${f.key}`}
              label={f.label}
              unit={f.unit}
              placeholder={f.placeholder}
              value={values[f.key]}
              highlighted={filled.includes(f.key)}
              onChange={(val) => setValues((prev) => ({ ...prev, [f.key]: val }))}
            />
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {filled.length < 2 && `Enter ${2 - filled.length} more value${filled.length === 1 ? '' : 's'}.`}
            {filled.length === 2 && 'Solved.'}
            {filled.length > 2 && 'Too many values. Clear one so exactly two remain.'}
          </p>
          <Button variant="outline" size="sm" onClick={() => setValues({ V: '', I: '', R: '', P: '' })}>
            <RotateCcw aria-hidden="true" />
            Clear
          </Button>
        </div>
      </Panel>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {FIELDS.map((f) => (
          <Readout
            key={f.key}
            label={f.label}
            value={result ? formatEng(result[f.key], f.unit) : '—'}
            emphasis={Boolean(result) && !filled.includes(f.key)}
          />
        ))}
      </div>

      <Panel title="Relationships">
        <div className="flex flex-wrap gap-2">
          <Formula>V = I × R</Formula>
          <Formula>I = V / R</Formula>
          <Formula>R = V / I</Formula>
          <Formula>P = V × I</Formula>
          <Formula>P = I² × R</Formula>
          <Formula>P = V² / R</Formula>
        </div>
      </Panel>
    </div>
  )
}
