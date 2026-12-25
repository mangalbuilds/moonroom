import { useState } from 'react'
import type { Release } from '../types'
import { formatDate } from '../types'
import { Poster } from '../components/ui'
import { AudioPlayer } from '../components/AudioPlayer'
import { SEED_RELEASES } from '../data'
import { decodeRelease } from '../share'

function youtubeId(r: Release): string {
  const m = /(?:youtube\.com\/watch\?v=|youtu\.be\/|embed\/)([\w-]{6,})/.exec(r.mediaRef)
  if (m) return m[1]
  return /^[\w-]{6,}$/.test(r.mediaRef.trim()) ? r.mediaRef.trim() : ''
}

export function findForPublic(id: string, releases: Release[], sharedParam?: string | null): Release | undefined {
  // Priority: this browser's live data > snapshot carried in a magic
  // share link > bundled seed catalogue. Seeded links stay clean/short.
  const local = releases.find((r) => r.id === id)
  if (local) return local
  if (sharedParam) {
    const decoded = decodeRelease(sharedParam)
    if (decoded && decoded.id === id) return decoded
  }
  return SEED_RELEASES.find((r) => r.id === id)
}

export function PublicPage({ id, releases, sharedParam }: { id: string; releases: Release[]; sharedParam?: string | null }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const r = findForPublic(id, releases, sharedParam)

  if (!r) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 text-center">
        <a href="#/" className="text-sm font-semibold text-moon hover:underline">← Studio</a>
        <h1 className="mt-8 font-display text-4xl font-bold">This release isn’t here</h1>
        <p className="mt-3 text-muted">The page you opened doesn’t match any release in the Moonroom catalogue. It may have been removed, or the link may be incomplete.</p>
        <p className="mt-6"><a href="#/" className="rounded-full bg-moon px-5 py-2.5 text-sm font-bold text-ink">Go to Moonroom</a></p>
      </main>
    )
  }

  const videoId = r.type === 'Film' ? youtubeId(r) : ''
  const audioSrc = r.type === 'Music' ? r.mediaRef : ''

  return (
    <main>
      <header className="sticky top-0 z-30 px-4 pt-4 sm:px-6">
        <a
          href="#/"
          className="inline-flex items-center gap-1.5 rounded-full border border-cream/25 bg-ink/85 px-4 py-2 text-sm font-bold text-cream shadow-lg backdrop-blur transition hover:bg-moon hover:text-ink"
        >
          <span aria-hidden>←</span> Studio
        </a>
      </header>

      <div className="relative -mt-14 overflow-hidden">
        <div className="absolute inset-0" aria-hidden>
          {r.posterFile
            ? <img src={r.posterFile} alt="" className="h-full w-full scale-110 object-cover opacity-45 blur-md" />
            : <div className="h-full w-full opacity-45 blur-md"><Poster r={r} /></div>}
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to top, #0a0d12 8%, rgba(10,13,18,.55) 45%, rgba(10,13,18,.45))' }}
          />
          <div aria-hidden className="moonroom-stars moonroom-twinkle absolute -inset-10" />
          {[8, 22, 38, 55, 71, 86, 94].map((left, i) => (
            <span
              key={left}
              aria-hidden
              className="dust absolute bottom-16 block h-1.5 w-1.5 rounded-full bg-moon-soft"
              style={{ left: `${left}%`, animationDelay: `${i * 1.1}s`, opacity: 0.7 }}
            />
          ))}
        </div>
        <div className="relative mx-auto grid max-w-5xl items-center gap-8 px-4 pb-14 pt-28 sm:px-6 md:grid-cols-[300px_1fr] md:pt-32">
          <div className="relative mx-auto w-56 shrink-0 sm:w-64 md:mx-0 md:w-full">
            <div aria-hidden className="moonroom-halo absolute -inset-8 rounded-full bg-moon/25 blur-3xl" />
            {r.type === 'Music' && (
              <div
                aria-hidden
                className="moonroom-vinyl absolute -right-16 top-1/2 z-0 hidden h-52 w-52 -translate-y-1/2 rounded-full border border-cream/10 sm:block md:-right-24 md:h-64 md:w-64"
                style={{
                  background: 'repeating-radial-gradient(circle, #14161a 0 3px, #1d2026 3px 5px)',
                  animationPlayState: isPlaying ? 'running' : 'paused',
                  boxShadow: '0 18px 44px rgba(0,0,0,.6)',
                }}
              >
                <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-moon text-center text-[9px] font-bold leading-tight text-ink">
                  MOON<br />ROOM
                </span>
              </div>
            )}
            <div className="poster-shadow relative z-10 aspect-[4/5] overflow-hidden rounded-2xl">
              <Poster r={r} />
            </div>
          </div>
          <div className="relative z-10 text-center md:text-left">
            <p className="text-xs font-bold tracking-[0.35em] text-moon-soft">{r.type === 'Music' ? 'NEW SINGLE' : 'SHORT FILM'} · {r.genre.toUpperCase()}</p>
            <h1 className="mt-3 font-display text-5xl font-bold leading-[1.02] sm:text-6xl">{r.title}</h1>
            <p className="mt-3 text-lg text-cream/85">{r.artist} · {formatDate(r.date)}</p>
            {r.description && <p className="mx-auto mt-4 max-w-xl leading-relaxed text-cream/80 md:mx-0">{r.description}</p>}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl space-y-10 px-4 py-10 sm:px-6">
        <section aria-labelledby="listen-h">
          <h2 id="listen-h" className="font-display text-2xl font-bold">{r.type === 'Music' ? 'Listen' : 'Watch the trailer'}</h2>
          <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-panel p-4 sm:p-5">
            {r.type === 'Music' ? (
              audioSrc ? (
                <div>
                  <AudioPlayer src={audioSrc} title={r.title} onPlayingChange={setIsPlaying} />
                  <p className="mt-2 text-xs text-muted">60-second studio preview. Full release lands on {formatDate(r.date)}.</p>
                </div>
              ) : <p className="text-sm text-muted">Audio preview coming soon — the master is still in production.</p>
            ) : videoId ? (
              <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
                <iframe
                  key={videoId}
                  src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0`}
                  title={`Trailer for ${r.title}`}
                  className="h-full w-full"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            ) : (
              <p className="text-sm text-muted">Trailer coming soon — filming is still under way for this release.</p>
            )}
          </div>
        </section>

        <div className="grid gap-8 sm:grid-cols-2">
          <section aria-labelledby="credits-h">
            <h2 id="credits-h" className="font-display text-2xl font-bold">Credits</h2>
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-cream/75">{r.credits || 'Full credits will be published with the release.'}</p>
          </section>
          <section aria-labelledby="links-h">
            <h2 id="links-h" className="font-display text-2xl font-bold">{r.type === 'Music' ? 'Listen on' : 'Links'}</h2>
            {r.links.length ? (
              <ul className="mt-3 space-y-2">
                {r.links.map((l) => (
                  <li key={l.url}>
                    <a href={l.url} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-xl border border-line bg-panel px-4 py-3 text-sm font-semibold transition hover:border-moon/50">
                      {l.label}<span aria-hidden>↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-muted">{r.type === 'Music' ? 'Streaming links will appear here closer to release day.' : 'Trailer and festival links will appear here closer to release day.'}</p>
            )}
          </section>
        </div>

        <footer className="border-t border-line pt-5 text-center text-xs text-muted">
          A Moonroom Studios release · {formatDate(r.date)}
        </footer>
      </div>
    </main>
  )
}
