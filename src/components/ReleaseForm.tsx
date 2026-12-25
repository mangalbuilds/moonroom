import { useMemo, useState } from 'react'
import type { Release, ReleaseType } from '../types'
import { slugify, stagesFor } from '../types'
import { POSTER_PALETTES } from '../data'

interface Props {
  initial?: Release
  existingIds: string[]
  onSubmit: (r: Release) => void
  onCancel: () => void
}

const inputCls =
  'w-full rounded-lg border border-line bg-panel px-3 py-2.5 text-sm text-cream placeholder:text-muted/60 focus:border-moon/60 focus:outline-none'

export function ReleaseForm({ initial, existingIds, onSubmit, onCancel }: Props) {
  const [title, setTitle] = useState(initial?.title ?? '')
  const [type, setType] = useState<ReleaseType>(initial?.type ?? 'Music')
  const [date, setDate] = useState(initial?.date ?? '')
  const [stage, setStage] = useState<Release['stage']>(initial?.stage ?? 'Concept')
  const [genre, setGenre] = useState(initial?.genre ?? '')
  const [artist, setArtist] = useState(initial?.artist ?? '')
  const [description, setDescription] = useState(initial?.description ?? '')
  const [credits, setCredits] = useState(initial?.credits ?? '')
  const [mediaRef, setMediaRef] = useState(initial?.mediaRef ?? '')
  const [links, setLinks] = useState<{ label: string; url: string }[]>(
    initial?.links?.length ? initial.links : [{ label: '', url: '' }],
  )
  const [palette, setPalette] = useState(initial?.posterPalette ?? 'amber')
  const [checklist, setChecklist] = useState(initial?.checklist ?? { cover: false, media: false, credits: false, links: false })
  const [error, setError] = useState<string | null>(null)

  const stages = useMemo(() => stagesFor(type), [type])

  function handleType(t: ReleaseType) {
    setType(t)
    if (!stagesFor(t).includes(stage)) setStage('Concept')
  }

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) { setError('Title is required.'); return }
    if (!date) { setError('Release date is required.'); return }
    let id = initial?.id ?? slugify(title)
    if (!initial) {
      let n = 2
      const base = id
      while (existingIds.includes(id)) id = `${base}-${n++}`
    }
    const cleanLinks = links
      .map((l) => ({ label: l.label.trim(), url: l.url.trim() }))
      .filter((l) => l.url)
    if (links.some((l) => l.url.trim() && !l.label.trim())) { setError('Every link needs a label (e.g. Spotify).'); return }
    const media = mediaRef.trim()
    const isYoutube = type === 'Film' && /(?:youtube\.com\/watch\?v=|youtu\.be\/|embed\/)([\w-]{6,})/.exec(media)
    onSubmit({
      id,
      title: title.trim(),
      type,
      date,
      stage,
      genre: genre.trim(),
      artist: artist.trim(),
      description: description.trim(),
      credits: credits.trim(),
      mediaRef: isYoutube ? (isYoutube as RegExpExecArray)[1] : media,
      links: cleanLinks,
      checklist: { ...checklist, links: checklist.links || cleanLinks.length > 0 },
      posterFile: initial?.posterFile,
      posterPalette: palette,
    })
  }

  const check = (key: keyof typeof checklist, label: string) => (
    <label key={key} className="flex items-center gap-2 rounded-lg border border-line bg-panel2 px-3 py-2.5 text-sm">
      <input
        type="checkbox"
        checked={checklist[key]}
        onChange={(e) => setChecklist((c) => ({ ...c, [key]: e.target.checked }))}
        className="h-4 w-4 accent-[#e9c46a]"
      />
      {label}
    </label>
  )

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      {error && (
        <p role="alert" className="rounded-lg border border-bad/40 bg-bad/10 px-3 py-2.5 text-sm font-medium text-bad">{error}</p>
      )}
      <div>
        <label htmlFor="f-title" className="mb-1 block text-sm font-semibold">Title *</label>
        <input id="f-title" value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="e.g. Midnight Signals" className={inputCls} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="f-type" className="mb-1 block text-sm font-semibold">Type *</label>
          <select id="f-type" value={type} onChange={(e) => handleType(e.target.value as ReleaseType)} className={inputCls}>
            <option>Music</option><option>Film</option>
          </select>
        </div>
        <div>
          <label htmlFor="f-date" className="mb-1 block text-sm font-semibold">Release date *</label>
          <input id="f-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} required className={inputCls} />
        </div>
        <div>
          <label htmlFor="f-stage" className="mb-1 block text-sm font-semibold">Production stage</label>
          <select id="f-stage" value={stage} onChange={(e) => setStage(e.target.value as Release['stage'])} className={inputCls}>
            {stages.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="f-genre" className="mb-1 block text-sm font-semibold">Genre</label>
          <input id="f-genre" value={genre} onChange={(e) => setGenre(e.target.value)} placeholder="Indie Electronic" className={inputCls} />
        </div>
      </div>
      <div>
        <label htmlFor="f-artist" className="mb-1 block text-sm font-semibold">{type === 'Music' ? 'Artist' : 'Director'}</label>
        <input id="f-artist" value={artist} onChange={(e) => setArtist(e.target.value)} className={inputCls} />
      </div>
      <div>
        <label htmlFor="f-desc" className="mb-1 block text-sm font-semibold">Description</label>
        <textarea id="f-desc" value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className={inputCls} placeholder="One or two sentences for the public release page…" />
      </div>
      <div>
        <label htmlFor="f-credits" className="mb-1 block text-sm font-semibold">Credits</label>
        <textarea id="f-credits" value={credits} onChange={(e) => setCredits(e.target.value)} rows={2} className={inputCls} placeholder="Who made this, and who helped?" />
      </div>
      <div>
        <label htmlFor="f-media" className="mb-1 block text-sm font-semibold">{type === 'Music' ? 'Audio URL (local file path or link)' : 'Trailer (YouTube URL or video ID)'}</label>
        <input id="f-media" value={mediaRef} onChange={(e) => setMediaRef(e.target.value)} placeholder={type === 'Music' ? '/media/track-1.mp3' : 'https://www.youtube.com/watch?v=…'} className={inputCls} />
      </div>
      <fieldset>
        <legend className="mb-1 text-sm font-semibold">{type === 'Music' ? 'Platform links (shown as “Listen on”)' : 'Links (shown on the public page)'}</legend>
        <p className="mb-2 text-xs text-muted">Add the real YouTube / Spotify / Apple Music / Bandcamp (or IMDb) URLs. Leave a row blank to skip it.</p>
        <div className="space-y-2">
          {links.map((l, i) => (
            <div key={i} className="flex gap-2">
              <div className="w-32 shrink-0">
                <label htmlFor={`link-label-${i}`} className="sr-only">Link label {i + 1}</label>
                <input
                  id={`link-label-${i}`} value={l.label} placeholder="Spotify"
                  onChange={(e) => setLinks((prev) => prev.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)))}
                  className={inputCls}
                />
              </div>
              <div className="min-w-0 flex-1">
                <label htmlFor={`link-url-${i}`} className="sr-only">Link URL {i + 1}</label>
                <input
                  id={`link-url-${i}`} value={l.url} placeholder="https://…" inputMode="url"
                  onChange={(e) => setLinks((prev) => prev.map((x, j) => (j === i ? { ...x, url: e.target.value } : x)))}
                  className={inputCls}
                />
              </div>
              <button
                type="button" aria-label={`Remove link ${i + 1}`}
                onClick={() => setLinks((prev) => (prev.length > 1 ? prev.filter((_, j) => j !== i) : [{ label: '', url: '' }]))}
                className="shrink-0 rounded-lg border border-line px-2.5 text-sm text-muted transition hover:text-bad"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setLinks((prev) => [...prev, { label: '', url: '' }])}
          className="mt-2 text-sm font-semibold text-moon hover:underline"
        >
          + Add another link
        </button>
      </fieldset>
      {!initial?.posterFile && (
        <div>
          <label htmlFor="f-poster" className="mb-1 block text-sm font-semibold">Poster colour (fallback artwork)</label>
          <select id="f-poster" value={palette} onChange={(e) => setPalette(e.target.value)} className={inputCls}>
            {Object.entries(POSTER_PALETTES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
          <p className="mt-1 text-xs text-muted">Seeded releases carry bespoke poster files; new releases get a generated moon poster in this palette.</p>
        </div>
      )}
      <fieldset>
        <legend className="mb-2 text-sm font-semibold">Release assets ready?</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {check('cover', 'Cover artwork done')}
          {check('media', type === 'Music' ? 'Audio master done' : 'Trailer done')}
          {check('credits', 'Credits complete')}
          {check('links', 'Publishing links ready')}
        </div>
      </fieldset>
      <div className="flex flex-wrap gap-2 pt-1">
        <button type="submit" className="rounded-full bg-moon px-5 py-2.5 text-sm font-bold text-ink transition hover:bg-moon-soft">
          {initial ? 'Save changes' : 'Create release'}
        </button>
        <button type="button" onClick={onCancel} className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-cream transition hover:bg-panel2">
          Cancel
        </button>
      </div>
    </form>
  )
}
