import { cn } from '@/lib/utils'
import { TOOL_GROUPS, TOOLS, type ToolId } from '@/lib/tools'

export function toolHref(id: ToolId) {
  return `#/${id}`
}

export function ToolNav({ active }: { active: ToolId }) {
  return (
    <nav aria-label="Tools" className="flex flex-col gap-6">
      {TOOL_GROUPS.map((group) => {
        const tools = TOOLS.filter((t) => t.group === group.id)
        return (
          <div key={group.id} className="flex flex-col gap-2">
            <h2 className="px-3 font-mono text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
              {group.label}
            </h2>
            <ul className="relative ml-3 flex flex-col border-l-2 border-primary/15">
              {tools.map((t) => {
                const Symbol = t.symbol
                const selected = t.id === active
                return (
                  <li key={t.id} className="relative">
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute top-1/2 -left-[5px] size-2 -translate-y-1/2 rounded-full border-2 border-background',
                        selected ? 'bg-accent ring-2 ring-primary' : 'bg-primary/25',
                      )}
                    />
                    <a
                      href={toolHref(t.id)}
                      aria-current={selected ? 'page' : undefined}
                      className={cn(
                        'ml-3 flex items-center gap-3 rounded-lg px-2.5 py-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                        selected ? 'bg-card text-foreground shadow-sm ring-1 ring-border' : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                      )}
                    >
                      <Symbol className={cn('size-6 shrink-0', selected ? 'text-primary' : 'text-current')} />
                      <span className="flex min-w-0 flex-col">
                        <span className="truncate text-sm font-medium">{t.label}</span>
                        <span className="truncate text-xs text-muted-foreground">{t.blurb}</span>
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        )
      })}
    </nav>
  )
}
