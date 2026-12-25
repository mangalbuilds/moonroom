import { useMemo } from 'react'
import type { Release } from '../types'
import { bucketOf, formatDate, missingAssets, readiness } from '../types'
import { useNow } from '../hooks'
import { Poster, TypeBadge, EmptyState } from '../components/ui'
import { publicHref } from '../share'

function countdownParts(target: Date, now: Date) {
  const diff = Math.max(0, target.getTime() - now.getTime())
  const days = Math.floor(diff / 86400000)
  const hours = Math.floor(diff / 3600000) % 24
  const mins = Math.floor(diff / 60000) % 60
  const secs = Math.floor(diff / 1000) % 60
  return { days, hours, mins, secs }
}

/** Ticking isolated here so the rest of the dashboard does not re-render every second. */
function CountdownBoxes({ target, title }: { target: Date; title: string }) {
  const now = useNow()
  const parts = countdownParts(target, now)
  return (
    <div className="mt-6 flex items-start justify-center gap-3 sm:gap-5" role="timer" aria-label={`Countdown to ${title}: ${parts.days} days, ${parts.hours} hours, ${parts.mins} minutes`}>
      {([[parts.days, 'DAYS'], [parts.hours, 'HRS'], [parts.mins, 'MIN'], [parts.secs, 'SEC']] as const).map(([v, l]) => (
        <div key={l} className="min-w-16 rounded-xl bg-ink/60 px-3 py-2 backdrop-blur sm:min-w-20">
          <span className="block font-display text-3xl font-bold tabular-nums sm:text-4xl">{String(v).padStart(2, '0')}</span>
          <span className="text-[10px] font-bold tracking-widest text-muted">{l}</span>
        </div>
      ))}
    </div>
  )
}

export function Dashboard({ releases }: { releases: Release[] }) {
  const next = useMemo(() => {
    const upcoming = releases
      .filter((r) => bucketOf(r) !== 'past')
      .sort((a, b) => a.date.localeCompare(b.date))
    return upcoming[0] ?? null
  }, [releases])

  const active = releases.filter((r) => r.stage !== 'Released').length
  const pendingAssets = releases.reduce((n, r) => n + (r.stage === 'Released' ? 0 : missingAssets(r).length), 0)
  const avgReadiness = releases.length ? Math.round(releases.reduce((s, r) => s + readiness(r), 0) / releases.length) : 0
  const continueWorking = releases
    .filter((r) => r.stage !== 'Released')
    .sort((a, b) => readiness(a) - readiness(b) || a.date.localeCompare(b.date))
    .slice(0, 4)

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs font-bold tracking-[0.3em] text-moon">MOONROOM</p>
        <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">Studio Releases</h1>
        <p className="mt-1 text-sm text-muted">Your creative production hub — every song and film, in one place.</p>
      </header>

      {next ? (
        <section aria-label="Next release countdown" className="relative overflow-hidden rounded-3xl border border-line">
          <div className="absolute inset-0">
            {next.posterFile
              ? <img src={next.posterFile} alt="" aria-hidden className="hero-zoom h-full w-full object-cover opacity-50" />
              : <div className="h-full w-full bg-panel2" />}
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/20" />
          </div>
          <div className="relative px-6 py-10 text-center sm:py-14">
            <p className="text-xs font-bold tracking-[0.35em] text-moon-soft">NEXT RELEASE</p>
            <h2 className="mt-2 font-display text-4xl font-bold sm:text-5xl">{next.title}</h2>
            <p className="mt-1 text-sm text-cream/80">{next.type} · {formatDate(next.date)} · {next.artist}</p>
            <CountdownBoxes target={new Date(`${next.date}T19:00:00`)} title={next.title} />
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <a href={`#/release/${next.id}`} className="rounded-full bg-moon px-5 py-2.5 text-sm font-bold text-ink transition hover:bg-moon-soft">Open workspace</a>
              <a href={publicHref(next)} className="rounded-full border border-cream/30 bg-ink/40 px-5 py-2.5 text-sm font-semibold backdrop-blur transition hover:bg-ink/70">View public page</a>
            </div>
          </div>
        </section>
      ) : (
        <EmptyState title="Nothing upcoming" body="Every release in the studio has shipped. Create a new release to start the next countdown." action={<a href="#/new" className="rounded-full bg-moon px-5 py-2.5 text-sm font-bold text-ink">+ New release</a>} />
      )}

      <section aria-label="Studio stats" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {([
          ['Active projects', active],
          ['Next release', next ? formatDate(next.date) : '—'],
          ['Pending assets', pendingAssets],
          ['Avg. readiness', `${avgReadiness}%`],
        ] as const).map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-line bg-panel px-4 py-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</p>
            <p className="mt-1 truncate font-display text-2xl font-bold">{value}</p>
          </div>
        ))}
      </section>

      <section aria-labelledby="continue-h">
        <div className="mb-3 flex items-end justify-between">
          <h2 id="continue-h" className="font-display text-xl font-bold">Continue working</h2>
          <a href="#/library" className="text-sm font-semibold text-moon hover:underline">View library →</a>
        </div>
        {continueWorking.length ? (
          <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-panel">
            {continueWorking.map((r) => (
              <li key={r.id}>
                <a href={`#/release/${r.id}`} className="flex items-center gap-4 px-4 py-3 transition hover:bg-panel2">
                  <span className="h-14 w-11 shrink-0 overflow-hidden rounded-md poster-shadow"><Poster r={r} /></span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2"><span className="truncate font-semibold">{r.title}</span><TypeBadge type={r.type} /></span>
                    <span className="block truncate text-xs text-muted">{r.stage} · {formatDate(r.date)} · missing: {missingAssets(r).join(', ') || 'nothing'}</span>
                  </span>
                  <span className="shrink-0 font-display text-lg font-bold text-moon">{readiness(r)}%</span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState title="All caught up" body="No active projects need attention right now." />
        )}
      </section>
    </div>
  )
}
