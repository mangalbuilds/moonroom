import { useMemo, useState } from 'react'
import type { Release, ReleaseType } from '../types'
import { bucketOf, formatDate } from '../types'
import { Poster, ReadinessBar, StagePill, TypeBadge, EmptyState } from '../components/ui'

type TypeFilter = 'All' | ReleaseType
type BucketFilter = 'All' | 'upcoming' | 'past'

export function matchesBucket(r: Release, f: BucketFilter): boolean {
  if (f === 'All') return true
  const b = bucketOf(r)
  return f === 'upcoming' ? b === 'upcoming' : b === 'past' || b === 'overdue'
}

export function Library({ releases }: { releases: Release[] }) {
  const [query, setQuery] = useState('')
  const [type, setType] = useState<TypeFilter>('All')
  const [bucket, setBucket] = useState<BucketFilter>('All')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return releases.filter((r) => {
      if (type !== 'All' && r.type !== type) return false
      if (!matchesBucket(r, bucket)) return false
      if (q && !`${r.title} ${r.genre} ${r.artist}`.toLowerCase().includes(q)) return false
      return true
    })
  }, [releases, query, type, bucket])

  const pill = (active: boolean) =>
    `rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${active ? 'bg-moon text-ink' : 'border border-line bg-panel text-muted hover:text-cream'}`

  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold">Release Library</h1>
          <p className="mt-1 text-sm text-muted">Every song and film the studio has made — or is making.</p>
        </div>
        <a href="#/new" className="rounded-full bg-moon px-5 py-2.5 text-sm font-bold text-ink transition hover:bg-moon-soft">+ New release</a>
      </header>

      <div className="space-y-3">
        <div>
          <label htmlFor="lib-search" className="sr-only">Search releases</label>
          <input
            id="lib-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)}
            placeholder="Search title, genre, artist…" className="w-full rounded-full border border-line bg-panel px-4 py-2.5 text-sm placeholder:text-muted/60 focus:border-moon/60 focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by type">
          {(['All', 'Music', 'Film'] as TypeFilter[]).map((t) => (
            <button key={t} type="button" onClick={() => setType(t)} aria-pressed={type === t} className={pill(type === t)}>{t}</button>
          ))}
          <span aria-hidden className="mx-1 hidden w-px bg-line sm:block" />
          {(['All', 'Upcoming', 'Past'] as const).map((t) => {
            const v: BucketFilter = t === 'All' ? 'All' : (t.toLowerCase() as BucketFilter)
            return <button key={t} type="button" onClick={() => setBucket(v)} aria-pressed={bucket === v} className={pill(bucket === v)}>{t}</button>
          })}
        </div>
      </div>

      {results.length ? (
        <ul key={`${type}-${bucket}`} className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4" aria-label="Releases">
          {results.map((r, i) => (
            <li key={r.id} className="card-in flex" style={{ animationDelay: `${i * 70}ms` }}>
              <a href={`#/release/${r.id}`} className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-line bg-panel transition duration-300 hover:-translate-y-1.5 hover:border-moon/60 hover:shadow-[0_22px_48px_rgba(0,0,0,.55),0_0_0_1px_rgba(233,196,106,.25)] focus-visible:border-moon">
                <span className="relative block aspect-[4/5] shrink-0 overflow-hidden">
                  <span className="block h-full w-full transition duration-500 group-hover:scale-[1.06]"><Poster r={r} /></span>
                  <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -translate-x-[160%] rotate-12 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[420%]" />
                </span>
                <span className="flex flex-1 flex-col px-3.5 py-3">
                  <span className="block truncate font-display text-[15px] font-bold sm:text-base" title={r.title}>{r.title}</span>
                  <span className="mt-1.5 flex items-center gap-1.5">
                    <StagePill r={r} /><TypeBadge type={r.type} />
                  </span>
                  <span className="mt-auto pt-2.5">
                    <span className="mb-1.5 block text-[11px] text-muted">{formatDate(r.date)}</span>
                    <ReadinessBar r={r} />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          title="No releases match"
          body="Try a different search or clear the filters — or add the release you were looking for."
          action={(
            <span className="flex flex-wrap justify-center gap-2">
              <button type="button" onClick={() => { setQuery(''); setType('All'); setBucket('All') }} className="rounded-full border border-line px-4 py-2 text-sm font-semibold hover:bg-panel2">Clear filters</button>
              <a href="#/new" className="rounded-full bg-moon px-4 py-2 text-sm font-bold text-ink">+ New release</a>
            </span>
          )}
        />
      )}
    </div>
  )
}
