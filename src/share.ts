import type { Release, ReleaseType } from './types'
import { stagesFor } from './types'
import { SEED_RELEASES } from './data'

/**
 * Magic share links: for user-created releases, the release snapshot is
 * encoded into the URL itself (`#/r/<slug>?d=<base64url>`), so the public
 * page renders on any browser/device without a backend. Seeded demo
 * releases keep clean short links because they ship with the app.
 * The encoded value is a snapshot: later edits in the creator's browser
 * do not change previously copied links.
 */

const SEED_IDS = new Set(SEED_RELEASES.map((r) => r.id))

export function isSeedId(id: string): boolean {
  return SEED_IDS.has(id)
}

export function encodeRelease(r: Release): string {
  const bytes = new TextEncoder().encode(JSON.stringify(r))
  let bin = ''
  bytes.forEach((b) => { bin += String.fromCharCode(b) })
  return btoa(bin).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '')
}

function str(v: unknown, fallback = ''): string {
  return typeof v === 'string' ? v : fallback
}

function bool(v: unknown): boolean {
  return v === true
}

/** Decode + validate. Returns null on anything malformed — never throws. */
export function decodeRelease(param: string): Release | null {
  try {
    const b64 = param.replaceAll('-', '+').replaceAll('_', '/')
    const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4)
    const bin = atob(padded)
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0))
    const obj = JSON.parse(new TextDecoder().decode(bytes)) as Record<string, unknown>
    if (!obj || typeof obj !== 'object') return null

    const id = str(obj.id)
    const title = str(obj.title)
    const type: ReleaseType = obj.type === 'Film' ? 'Film' : 'Music'
    if (!id || !title) return null

    const rawDate = str(obj.date)
    const date = /^\d{4}-\d{2}-\d{2}$/.test(rawDate) ? rawDate : '2027-01-01'
    const stageRaw = str(obj.stage, 'Concept') as Release['stage']
    const stage = (stagesFor(type) as readonly string[]).includes(stageRaw) ? stageRaw : 'Concept'

    const rawLinks = Array.isArray(obj.links) ? obj.links : []
    const links = rawLinks
      .filter((l): l is Record<string, unknown> => !!l && typeof l === 'object')
      .map((l) => ({ label: str(l.label, 'Link'), url: str(l.url) }))
      .filter((l) => l.url)

    const rawChecklist = (obj.checklist && typeof obj.checklist === 'object' ? obj.checklist : {}) as Record<string, unknown>
    const posterFileRaw = str(obj.posterFile)
    const paletteRaw = str(obj.posterPalette, 'amber')

    return {
      id,
      title,
      type,
      date,
      stage,
      genre: str(obj.genre),
      artist: str(obj.artist),
      description: str(obj.description),
      credits: str(obj.credits),
      mediaRef: str(obj.mediaRef),
      links,
      checklist: {
        cover: bool(rawChecklist.cover),
        media: bool(rawChecklist.media),
        credits: bool(rawChecklist.credits),
        links: bool(rawChecklist.links),
      },
      posterFile: posterFileRaw.startsWith('/posters/') ? posterFileRaw : undefined,
      posterPalette: /^[a-z]+$/.test(paletteRaw) ? paletteRaw : 'amber',
    }
  } catch {
    return null
  }
}

/** Hash href for a public page. Seeded releases stay short; user-created carry data. */
export function publicHref(r: Release): string {
  const base = `#/r/${r.id}`
  return isSeedId(r.id) ? base : `${base}?d=${encodeRelease(r)}`
}

/** Absolute copy-able URL for a public page. */
export function publicUrl(r: Release): string {
  return `${window.location.origin}${window.location.pathname}${publicHref(r)}`
}
