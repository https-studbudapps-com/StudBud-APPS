'use client'

import { useRef } from 'react'
import { Monitor, Moon, Settings, Sun, X } from 'lucide-react'
import { setThemePreference, useThemePreference, type ThemePreference } from '@/lib/theme'

const OPTIONS: { value: ThemePreference; label: string; hint: string; Icon: typeof Sun }[] = [
  { value: 'system', label: 'System', hint: 'Match this device', Icon: Monitor },
  { value: 'light', label: 'Light', hint: 'Bright surfaces', Icon: Sun },
  { value: 'dark', label: 'Dark', hint: 'Easier at night', Icon: Moon },
]

export function SettingsMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const preference = useThemePreference()

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground transition-colors hover:bg-primary-foreground/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <Settings aria-hidden="true" className="size-5" />
        <span className="sr-only">Settings</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="settings-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close()
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border bg-card p-0 text-card-foreground shadow-xl backdrop:bg-foreground/40 backdrop:backdrop-blur-sm"
      >
        <div className="flex flex-col gap-5 p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 id="settings-title" className="text-lg font-semibold tracking-tight">
              Settings
            </h2>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="flex size-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X aria-hidden="true" className="size-5" />
              <span className="sr-only">Close settings</span>
            </button>
          </div>

          <fieldset className="flex flex-col gap-3">
            <legend className="mb-3 text-sm font-medium">Appearance</legend>
            <div className="grid grid-cols-3 gap-2">
              {OPTIONS.map(({ value, label, hint, Icon }) => {
                const selected = preference === value
                return (
                  <label
                    key={value}
                    className={`flex cursor-pointer flex-col items-center gap-2 rounded-xl border p-3 text-center transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring ${
                      selected ? 'border-primary bg-primary/10 text-foreground' : 'bg-background hover:border-primary/50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="theme"
                      value={value}
                      checked={selected}
                      onChange={() => setThemePreference(value)}
                      className="sr-only"
                    />
                    <Icon aria-hidden="true" className={`size-6 ${selected ? 'text-primary' : 'text-muted-foreground'}`} />
                    <span className="text-sm font-medium">{label}</span>
                    <span className="text-xs leading-snug text-muted-foreground">{hint}</span>
                  </label>
                )
              })}
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {'Your choice is saved on this device.'}
            </p>
          </fieldset>
        </div>
      </dialog>
    </>
  )
}
