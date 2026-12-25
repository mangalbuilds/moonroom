import type { Release } from '../types'
import { bucketOf, readiness, stagesFor } from '../types'
import { POSTER_PALETTES } from '../data'

export function Poster({ r, className = '' }: { r: Release; className?: string }) {
  if (r.posterFile) {
    return <img src={r.posterFile} alt={`Poster artwork for ${r.title}`} className={`h-full w-full object-cover ${className}`} loading="lazy" decoding="async" />
  }
  const p = POSTER_PALETTES[r.posterPalette] ?? POSTER_PALETTES.amber
  return (
    <div
      role="img"
      aria-label={`Poster artwork for ${r.title}`}
      className={`flex h-full w-full flex-col justify-between p-5 ${className}`}
      style={{ background: `linear-gradient(160deg, ${p.to}, ${p.from} 70%)` }}
    >
      <span className="text-center text-[10px] font-semibold tracking-[0.35em] text-cream/70">MOONROOM STUDIOS</span>
      <span
        aria-hidden
        className="mx-auto block h-16 w-16 rounded-full"
        style={{ background: `radial-gradient(circle at 40% 38%, ${p.glow}, ${p.glow}00 72%)`, boxShadow: `0 0 40px ${p.glow}` }}
      />
      <span>
        <span className="block text-center font-display text-xl font-bold uppercase leading-tight text-cream">{r.title}</span>
        <span className="block text-center text-sm italic" style={{ color: p.glow }}>{r.artist}</span>
      </span>
    </div>
  )
}

export function ReadinessBar({ r }: { r: Release }) {
  const pct = readiness(r)
  return (
    <div>
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted">Readiness</span>
        <span className="font-semibold text-cream" aria-label={`Readiness ${pct} percent`}>{pct}%</span>
      </div>
      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-line" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`Readiness of ${r.title}`}>
        <div className={`h-full rounded-full transition-all duration-700 ease-out ${pct === 100 ? 'bg-ok' : pct >= 50 ? 'bg-moon' : 'bg-warn'}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

export function StagePill({ r }: { r: Release }) {
  const b = bucketOf(r)
  const overdue = b === 'overdue'
  return (
    <span className="inline-flex min-w-0 items-center gap-1.5">
      <span className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-line bg-panel2 px-2.5 py-1 text-[11px] font-semibold text-cream">
        {b === 'upcoming' && <span aria-hidden className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-ok" />}
        <span className="truncate">{r.stage}</span>
      </span>
      {overdue && <span className="shrink-0 rounded-full bg-bad/15 px-2 py-1 text-[11px] font-bold text-bad">Overdue</span>}
    </span>
  )
}

export function StageStepper({ r, onChange }: { r: Release; onChange: (stage: Release['stage']) => void }) {
  const stages = stagesFor(r.type)
  const idx = stages.indexOf(r.stage)
  return (
    <div>
      <h3 className="mb-2 text-sm font-semibold text-muted">Production stage</h3>
      <ol className="scroll-x flex min-w-max items-center gap-1 pb-1" aria-label={`Production stages for ${r.title}`}>
        {stages.map((s, i) => {
          const done = i < idx
          const current = i === idx
          return (
            <li key={s} className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => onChange(s)}
                aria-current={current ? 'step' : undefined}
                aria-label={`Set stage to ${s}${current ? ' (current stage)' : ''}`}
                className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  current ? 'bg-moon text-ink' : done ? 'bg-panel2 text-ok' : 'bg-panel2 text-muted hover:text-cream'
                }`}
              >
                {done ? '✓ ' : ''}{s}
              </button>
              {i < stages.length - 1 && <span aria-hidden className="h-px w-3 bg-line" />}
            </li>
          )
        })}
      </ol>
      <p className="mt-1 text-xs text-muted">Tap a stage to move this {r.type === 'Music' ? 'song' : 'film'} through its pipeline.</p>
    </div>
  )
}

export function TypeBadge({ type }: { type: Release['type'] }) {
  return (
    <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold tracking-wide ${type === 'Music' ? 'bg-moon/15 text-moon' : 'bg-teal-300/10 text-teal-200'}`}>
      {type.toUpperCase()}
    </span>
  )
}

export function EmptyState({ title, body, action }: { title: string; body: string; action?: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-line bg-panel px-6 py-14 text-center">
      <p className="text-4xl" aria-hidden>🌙</p>
      <h3 className="mt-3 font-display text-xl font-bold">{title}</h3>
      <p className="mx-auto mt-1 max-w-sm text-sm text-muted">{body}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
