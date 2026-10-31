'use client'

import { useState } from 'react'
import { AlertTriangle, Search } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Panel } from './primitives'

const WORKFLOW = [
  {
    step: 'Create a project',
    detail: 'Open Project Manager (AEPROJECT) and choose New Project. This creates a .wdp file that holds your drawing list and project settings.',
    command: 'AEPROJECT',
  },
  {
    step: 'Add a drawing',
    detail: 'Right-click the project and choose New Drawing. Pick the template your professor provides, then fill in the description and sheet number.',
    command: 'AEPROJECT',
  },
  {
    step: 'Set drawing properties',
    detail: 'Check the ladder reference numbers, wire-number format and component tag format before you start drawing.',
    command: 'AEPROPERTIES',
  },
  {
    step: 'Insert a ladder',
    detail: 'Set the rung spacing, the number of rungs and the starting reference number. Rails act as L1 and L2 for the control circuit.',
    command: 'AELADDER',
  },
  {
    step: 'Place components',
    detail: 'Use the Icon Menu to insert push buttons, relays, coils, contacts and motors. Components break wires automatically and get tagged.',
    command: 'AECOMPONENT',
  },
  {
    step: 'Draw wires',
    detail: 'Draw wires between component connection points. Use Multiple Bus when you need several parallel wires, for example three-phase power.',
    command: 'AEWIRE',
  },
  {
    step: 'Number the wires',
    detail: 'Run Wire Numbers on the drawing or the whole project so every conductor gets a unique number.',
    command: 'AEWIRENO',
  },
  {
    step: 'Audit and report',
    detail: 'Run Electrical Audit to catch unconnected wires and duplicate tags. Then generate a Bill of Materials or wire-list report.',
    command: 'AEAUDIT',
  },
]

type Shortcut = { keys: string; action: string; group: Group }
type Group = 'AutoCAD Electrical' | 'Drafting' | 'Modify' | 'View & Display' | 'Function Keys' | 'Keyboard'

const SHORTCUTS: Shortcut[] = [
  { keys: 'AEPROJECT', action: 'Open or close Project Manager', group: 'AutoCAD Electrical' },
  { keys: 'AELADDER', action: 'Insert a ladder', group: 'AutoCAD Electrical' },
  { keys: 'AECOMPONENT', action: 'Insert a component from the Icon Menu', group: 'AutoCAD Electrical' },
  { keys: 'AEWIRE', action: 'Insert a wire', group: 'AutoCAD Electrical' },
  { keys: 'AEMULTIBUS', action: 'Insert multiple parallel wires (bus)', group: 'AutoCAD Electrical' },
  { keys: 'AEWIRENO', action: 'Insert wire numbers', group: 'AutoCAD Electrical' },
  { keys: 'AETRIM', action: 'Trim a wire', group: 'AutoCAD Electrical' },
  { keys: 'AEEDITCOMPONENT', action: 'Edit a component (tag, catalog, description)', group: 'AutoCAD Electrical' },
  { keys: 'AESCOOT', action: 'Slide a component along its wire and keep it connected', group: 'AutoCAD Electrical' },
  { keys: 'AECOPYCOMP', action: 'Copy a component with a new tag', group: 'AutoCAD Electrical' },
  { keys: 'AEERASECOMP', action: 'Delete a component and heal the wire', group: 'AutoCAD Electrical' },
  { keys: 'AESOURCE', action: 'Insert a source signal arrow (goes to another sheet)', group: 'AutoCAD Electrical' },
  { keys: 'AEDESTINATION', action: 'Insert a destination signal arrow', group: 'AutoCAD Electrical' },
  { keys: 'AEPLC', action: 'Insert a parametric PLC I/O module', group: 'AutoCAD Electrical' },
  { keys: 'AEPROPERTIES', action: 'Drawing properties (ladder, tag and wire formats)', group: 'AutoCAD Electrical' },
  { keys: 'AEAUDIT', action: 'Electrical audit, finds wiring and tag errors', group: 'AutoCAD Electrical' },
  { keys: 'AEREPORT', action: 'Schematic reports (BOM, wire list, terminals)', group: 'AutoCAD Electrical' },
  { keys: 'AEUPDATETB', action: 'Update title blocks across the project', group: 'AutoCAD Electrical' },

  { keys: 'L', action: 'Line', group: 'Drafting' },
  { keys: 'PL', action: 'Polyline', group: 'Drafting' },
  { keys: 'C', action: 'Circle', group: 'Drafting' },
  { keys: 'REC', action: 'Rectangle', group: 'Drafting' },
  { keys: 'DT', action: 'Single-line text', group: 'Drafting' },
  { keys: 'MT', action: 'Multiline text', group: 'Drafting' },
  { keys: 'DIM', action: 'Smart dimension', group: 'Drafting' },
  { keys: 'H', action: 'Hatch', group: 'Drafting' },

  { keys: 'M', action: 'Move (use AESCOOT for components on wires)', group: 'Modify' },
  { keys: 'CO', action: 'Copy', group: 'Modify' },
  { keys: 'E', action: 'Erase', group: 'Modify' },
  { keys: 'TR', action: 'Trim', group: 'Modify' },
  { keys: 'EX', action: 'Extend', group: 'Modify' },
  { keys: 'O', action: 'Offset', group: 'Modify' },
  { keys: 'RO', action: 'Rotate', group: 'Modify' },
  { keys: 'MI', action: 'Mirror', group: 'Modify' },
  { keys: 'S', action: 'Stretch', group: 'Modify' },
  { keys: 'AR', action: 'Array', group: 'Modify' },
  { keys: 'MA', action: 'Match properties', group: 'Modify' },
  { keys: 'LA', action: 'Layer properties manager', group: 'Modify' },

  { keys: 'Z → E', action: 'Zoom extents to fit the whole drawing', group: 'View & Display' },
  { keys: 'Z → W', action: 'Zoom window', group: 'View & Display' },
  { keys: 'P', action: 'Pan (or hold the mouse wheel)', group: 'View & Display' },
  { keys: 'Double-click wheel', action: 'Zoom extents', group: 'View & Display' },
  { keys: 'RE', action: 'Regenerate the display', group: 'View & Display' },

  { keys: 'F2', action: 'Expand the command history', group: 'Function Keys' },
  { keys: 'F3', action: 'Object snap (OSNAP) on or off', group: 'Function Keys' },
  { keys: 'F7', action: 'Grid display on or off', group: 'Function Keys' },
  { keys: 'F8', action: 'Ortho mode on or off for straight wires', group: 'Function Keys' },
  { keys: 'F9', action: 'Snap mode on or off', group: 'Function Keys' },
  { keys: 'F10', action: 'Polar tracking on or off', group: 'Function Keys' },
  { keys: 'F12', action: 'Dynamic input on or off', group: 'Function Keys' },

  { keys: 'Esc', action: 'Cancel the current command', group: 'Keyboard' },
  { keys: 'Enter / Space', action: 'Finish a command, or repeat the last one', group: 'Keyboard' },
  { keys: 'Ctrl + Z', action: 'Undo', group: 'Keyboard' },
  { keys: 'Ctrl + Y', action: 'Redo', group: 'Keyboard' },
  { keys: 'Ctrl + S', action: 'Save', group: 'Keyboard' },
  { keys: 'Ctrl + 1', action: 'Properties palette', group: 'Keyboard' },
  { keys: 'Ctrl + 9', action: 'Show or hide the command line', group: 'Keyboard' },
  { keys: 'Ctrl + Tab', action: 'Switch between open drawings', group: 'Keyboard' },
  { keys: 'Shift + Right-click', action: 'Object snap override menu', group: 'Keyboard' },
]

const GROUPS: Group[] = ['AutoCAD Electrical', 'Drafting', 'Modify', 'View & Display', 'Function Keys', 'Keyboard']

const TIPS = [
  'Do not EXPLODE AutoCAD Electrical components. They lose their tags and attributes and stop showing in reports.',
  'Use AESCOOT or AEERASECOMP instead of plain Move or Erase on schematic components, so wires stay connected.',
  'Keep F8 (Ortho) on when drawing ladder wires so they stay perfectly horizontal or vertical.',
  'Run AEAUDIT before you submit. It finds wires that look connected but are not.',
  'Save often with Ctrl + S. Keep project drawings in the project folder so Project Manager can find them.',
]

export function AutocadElectrical() {
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState<Group | 'All'>('All')
  const q = query.trim().toLowerCase()

  const visible = SHORTCUTS.filter(
    (s) =>
      (group === 'All' || s.group === group) &&
      (!q || s.keys.toLowerCase().includes(q) || s.action.toLowerCase().includes(q)),
  )

  return (
    <div className="flex flex-col gap-6">
      <Panel
        title="Quick start: your first schematic"
        description="The basic order of work for a control schematic. Type a command at the command line and press Enter."
      >
        <ol className="flex flex-col gap-3">
          {WORKFLOW.map((w, i) => (
            <li key={w.step} className="flex gap-3 rounded-lg border bg-muted/30 p-3">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary font-mono text-xs font-semibold text-primary-foreground">
                {i + 1}
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="text-sm font-semibold">{w.step}</span>
                  <kbd className="rounded border bg-background px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                    {w.command}
                  </kbd>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{w.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </Panel>

      <Panel title="Important quick keys and commands" description="Search by key or by what you want to do, for example “wire” or “zoom”.">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 rounded-lg border bg-background px-3 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
            <Search aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
            <label htmlFor="acad-search" className="sr-only">
              Search shortcuts
            </label>
            <input
              id="acad-search"
              type="search"
              autoComplete="off"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search commands…"
              className="w-full min-w-0 bg-transparent py-2.5 text-sm outline-none placeholder:text-muted-foreground/60"
            />
          </div>

          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {(['All', ...GROUPS] as const).map((g) => (
              <button
                key={g}
                type="button"
                aria-pressed={group === g}
                onClick={() => setGroup(g)}
                className={cn(
                  'rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                  group === g ? 'border-primary bg-primary text-primary-foreground' : 'hover:bg-muted',
                )}
              >
                {g}
              </button>
            ))}
          </div>

          {visible.length === 0 ? (
            <p className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
              No matching commands.
            </p>
          ) : (
            <ul className="grid gap-2 sm:grid-cols-2">
              {visible.map((s) => (
                <li key={s.keys + s.group} className="flex items-center gap-3 rounded-lg border p-3">
                  <kbd className="shrink-0 rounded-md border border-b-2 bg-muted px-2 py-1 font-mono text-xs font-semibold">
                    {s.keys}
                  </kbd>
                  <span className="min-w-0 text-sm leading-snug text-pretty">{s.action}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Panel>

      <Panel title="Habits that save marks">
        <ul className="flex flex-col gap-3">
          {TIPS.map((tip) => (
            <li key={tip} className="flex gap-3 text-sm leading-relaxed">
              <AlertTriangle aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  )
}
