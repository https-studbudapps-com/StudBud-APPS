import Image from 'next/image'

const UPCOMING_KITS = [
  {
    name: 'Plumbing Kit',
    icon: '/kits/plumbing-kit.png',
    body: 'Pipe sizing, fixture units, drain slope and venting, with code references for the job.',
  },
  {
    name: 'Carpentry Kit',
    icon: '/kits/carpentry-kit.png',
    body: 'Stair and rafter calculators, span tables, board feet and fraction-friendly measurements.',
  },
  {
    name: 'HVAC Kit',
    icon: '/kits/hvac-kit.png',
    body: 'Heat load, duct sizing, airflow and refrigerant pressure–temperature charts.',
  },
  {
    name: 'Welding Kit',
    icon: '/kits/welding-kit.png',
    body: 'Electrode and wire selection, joint symbols, heat settings and shop safety.',
  },
  {
    name: 'Automotive Kit',
    icon: '/kits/automotive-kit.png',
    body: 'Torque specs, tire and gear ratios, fluid capacities and diagnostic code lookups.',
  },
  {
    name: 'Heavy Duty & Diesel Kit',
    icon: '/kits/diesel-kit.png',
    body: 'Engine displacement, hydraulic pressure and flow, air brake checks and service intervals.',
  },
  {
    name: 'Concrete & Masonry Kit',
    icon: '/kits/masonry-kit.png',
    body: 'Concrete volume, block and brick counts, mortar mixes, rebar spacing and cure times.',
  },
  {
    name: 'Millwright Kit',
    icon: '/kits/millwright-kit.png',
    body: 'Shaft alignment, belt and pulley speeds, bearing fits, bolt torque and rigging loads.',
  },
] as const

export function HomeMoreKits() {
  return (
    <section aria-labelledby="more-kits" className="border-t border-border bg-card/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-16 md:px-8 md:py-24">
        <div className="flex max-w-2xl flex-col gap-3">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">In the works</p>
          <h2 id="more-kits" className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            More trade kits are coming
          </h2>
          <p className="text-pretty leading-relaxed text-muted-foreground">
            Electrical Kit is the first in a series of offline toolkits for the trades. These are being designed now
            and will be released in the future, with the same one-price, no-ads approach.
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {UPCOMING_KITS.map((kit) => (
            <li key={kit.name} className="flex flex-col gap-4 rounded-lg border border-border bg-card p-5">
              <div className="flex items-start justify-between gap-3">
                <Image src={kit.icon || '/placeholder.svg'} alt="" width={56} height={56} className="size-14 rounded-2xl" />
                <span className="rounded-full border border-border px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Coming soon
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-lg font-semibold">{kit.name}</h3>
                <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{kit.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
