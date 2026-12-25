export type ReleaseType = 'Music' | 'Film'

export const MUSIC_STAGES = [
  'Concept', 'Recording', 'Mix & Master', 'Artwork', 'Scheduled', 'Released',
] as const
export const FILM_STAGES = [
  'Concept', 'Pre-production', 'Production', 'Post-production', 'Scheduled', 'Released',
] as const

export type Stage = (typeof MUSIC_STAGES)[number] | (typeof FILM_STAGES)[number]

export function stagesFor(type: ReleaseType): readonly Stage[] {
  return type === 'Music' ? MUSIC_STAGES : FILM_STAGES
}

export interface AssetChecklist {
  cover: boolean
  media: boolean
  credits: boolean
  links: boolean
}

export interface ReleaseLink { label: string; url: string }

export interface Release {
  id: string // stable slug
  title: string
  type: ReleaseType
  /** ISO date yyyy-mm-dd (local calendar date, no time) */
  date: string
  stage: Stage
  genre: string
  artist: string // artist for music, director for film
  description: string
  credits: string
  /** local audio path for Music, YouTube video id for Film ('' = none yet) */
  mediaRef: string
  links: ReleaseLink[]
  checklist: AssetChecklist
  /** bundled poster file for seeded releases, e.g. /posters/midnight-signals.svg */
  posterFile?: string
  /** fallback poster palette id for user-created releases */
  posterPalette: string
}

export type Bucket = 'upcoming' | 'past' | 'overdue'

export function readiness(r: Release): number {
  const c = r.checklist
  const done = [c.cover, c.media, c.credits, c.links].filter(Boolean).length
  return Math.round((done / 4) * 100)
}

export function missingAssetKeys(r: Release): (keyof AssetChecklist)[] {
  return (Object.keys(r.checklist) as (keyof AssetChecklist)[]).filter((k) => !r.checklist[k])
}

export function missingAssets(r: Release): string[] {
  const labels: Record<keyof AssetChecklist, string> = {
    cover: 'Cover artwork',
    media: r.type === 'Music' ? 'Audio master' : 'Trailer / media',
    credits: 'Credits',
    links: 'Publishing links',
  }
  return missingAssetKeys(r).map((k) => labels[k])
}

/** Specific next action per missing asset (workspace "Recommended actions"). */
export const ASSET_ACTION_TEXT: Record<keyof AssetChecklist, (r: Release) => string> = {
  cover: () => 'Upload final cover artwork',
  media: (r) => (r.type === 'Music' ? 'Upload the final audio master' : 'Add the trailer / final media'),
  credits: () => 'Add full credits',
  links: () => 'Add streaming / publishing links',
}

/** Derived from stage + date only — never stored, so it cannot drift. */
export function bucketOf(r: Release, todayISO = toISODate(new Date())): Bucket {
  if (r.stage === 'Released') return 'past'
  if (r.date < todayISO) return 'overdue'
  return 'upcoming'
}

export function toISODate(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function formatDate(iso: string): string {
  const d = new Date(`${iso}T12:00:00`)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric' })
}

export function slugify(title: string): string {
  return title.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'release'
}
