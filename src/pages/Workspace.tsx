import { useEffect, useRef, useState } from 'react'
import type { Release } from '../types'
import { ASSET_ACTION_TEXT, formatDate, missingAssetKeys, readiness } from '../types'
import { Poster, StageStepper, TypeBadge, EmptyState } from '../components/ui'
import { ReleaseForm } from '../components/ReleaseForm'
import { copyText } from '../hooks'
import { publicHref, publicUrl, isSeedId } from '../share'

interface Props {
  release: Release | undefined
  releases: Release[]
  onUpdate: (r: Release) => void
  onDelete: (id: string) => void
  notify: (msg: string) => void
}

export function Workspace({ release: r, releases, onUpdate, onDelete, notify }: Props) {
  const [editing, setEditing] = useState(false)
  const [confirmingDelete, setConfirmingDelete] = useState(false)
  const deleteBtnRef = useRef<HTMLButtonElement>(null)
  const cancelRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (confirmingDelete) cancelRef.current?.focus()
  }, [confirmingDelete])

  if (!r) {
    return (
      <EmptyState
        title="Release not found"
        body="That release may have been deleted, or the link is from another space. Head back to the library to pick another one."
        action={<a href="#/library" className="rounded-full bg-moon px-5 py-2.5 text-sm font-bold text-ink">← Back to library</a>}
      />
    )
  }

  const missing = missingAssetKeys(r)
  const pct = readiness(r)

  async function copyLink() {
    const url = publicUrl(r!)
    const ok = await copyText(url)
    if (!ok) {
      notify(`Copy failed — link is: ${url}`)
    } else {
      notify(isSeedId(r!.id)
        ? 'Public link copied to clipboard.'
        : 'Share link copied — it carries this release inside the URL, so it opens on any device.')
    }
  }

  function toggleCheck(key: keyof Release['checklist'], v: boolean) {
    onUpdate({ ...r!, checklist: { ...r!.checklist, [key]: v } })
  }

  return (
    <div className="space-y-6">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <a href="#/library" className="font-semibold text-moon hover:underline">← Library</a>
      </nav>

      <header className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="h-44 w-36 shrink-0 overflow-hidden rounded-xl poster-shadow sm:h-52 sm:w-44">
          <Poster r={r} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-3xl font-bold">{r.title}</h1>
            <TypeBadge type={r.type} />
          </div>
          <p className="mt-1 text-sm text-muted">{r.artist}{r.genre ? ` · ${r.genre}` : ''} · {formatDate(r.date)}</p>
          {r.description && <p className="mt-3 max-w-prose text-sm leading-relaxed text-cream/85">{r.description}</p>}
          {r.credits && <p className="mt-3 max-w-prose text-xs leading-relaxed text-muted"><span className="font-semibold text-cream/70">Credits:</span> {r.credits}</p>}
          <div className="mt-4 flex flex-wrap gap-2">
            <a href={publicHref(r)} className="rounded-full bg-moon px-4 py-2 text-sm font-bold text-ink transition hover:bg-moon-soft">Preview public page</a>
            <button type="button" onClick={copyLink} className="rounded-full border border-line px-4 py-2 text-sm font-semibold transition hover:bg-panel2">Copy public link</button>
            <button type="button" onClick={() => setEditing((e) => !e)} aria-expanded={editing} className="rounded-full border border-line px-4 py-2 text-sm font-semibold transition hover:bg-panel2">{editing ? 'Close editor' : 'Edit details'}</button>
          </div>
        </div>
      </header>

      {editing && (
        <section aria-label="Edit release" className="rounded-2xl border border-line bg-panel2 p-5">
          <h2 className="mb-4 font-display text-lg font-bold">Edit {r.title}</h2>
          <ReleaseForm
            initial={r}
            existingIds={releases.map((x) => x.id)}
            onCancel={() => setEditing(false)}
            onSubmit={(next) => { onUpdate(next); setEditing(false); notify('Changes saved in this browser.') }}
          />
        </section>
      )}

      <section className="rounded-2xl border border-line bg-panel p-5" aria-label="Production pipeline">
        <StageStepper r={r} onChange={(stage) => { onUpdate({ ...r, stage }); notify(`Stage updated to ${stage}.`) }} />
      </section>

      <div className="grid gap-4 lg:grid-cols-5">
        <section className="rounded-2xl border border-line bg-panel p-5 lg:col-span-3" aria-labelledby="assets-h">
          <div className="flex items-center justify-between">
            <h2 id="assets-h" className="font-display text-lg font-bold">Release assets</h2>
            <span className="font-display text-xl font-bold text-moon">{pct}% ready</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-line" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`Overall readiness ${pct} percent`}>
            <div className="h-full rounded-full bg-moon transition-all" style={{ width: `${pct}%` }} />
          </div>
          <ul className="mt-4 space-y-2">
            {([
              ['cover', 'Cover artwork'],
              ['media', r.type === 'Music' ? 'Audio master / preview' : 'Trailer / media'],
              ['credits', 'Credits complete'],
              ['links', 'Publishing links ready'],
            ] as const).map(([key, label]) => (
              <li key={key}>
                <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-line bg-panel2 px-3.5 py-3 text-sm">
                  <input type="checkbox" checked={r.checklist[key]} onChange={(e) => toggleCheck(key, e.target.checked)} className="h-4 w-4 accent-[#e9c46a]" />
                  <span className={r.checklist[key] ? 'text-muted line-through' : 'font-medium'}>{label}</span>
                  <span className="ml-auto text-xs font-bold">{r.checklist[key] ? <span className="text-ok">Done</span> : <span className="text-warn">Pending</span>}</span>
                </label>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-line bg-panel p-5 lg:col-span-2" aria-labelledby="actions-h">
          <h2 id="actions-h" className="font-display text-lg font-bold">Recommended actions</h2>
          {missing.length ? (
            <ul className="mt-3 space-y-2 text-sm">
              {missing.map((k) => (
                <li key={k} className="flex gap-2 rounded-lg bg-panel2 px-3 py-2.5">
                  <span aria-hidden className="text-warn">●</span><span>{ASSET_ACTION_TEXT[k](r)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 rounded-lg bg-ok/10 px-3 py-2.5 text-sm font-medium text-ok">Everything is ready. This release is good to ship 🎉</p>
          )}
          <p className="mt-4 text-xs leading-relaxed text-muted">Readiness counts finished assets. The production stage above tracks where the work itself stands — the two update independently.</p>
        </section>
      </div>

      <section className="rounded-2xl border border-bad/30 bg-panel p-5" aria-label="Danger zone">
        <h2 className="font-display text-lg font-bold text-bad">Delete release</h2>
        <p className="mt-1 text-sm text-muted">Removing “{r.title}” deletes it from this browser’s studio workspace. This cannot be undone.</p>
        <button ref={deleteBtnRef} type="button" onClick={() => setConfirmingDelete(true)} className="mt-3 rounded-full border border-bad/50 px-4 py-2 text-sm font-semibold text-bad transition hover:bg-bad/10">
          Delete {r.title}…
        </button>
      </section>

      {confirmingDelete && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 sm:items-center" role="dialog" aria-modal="true" aria-labelledby="del-h">
          <div className="w-full max-w-md rounded-2xl border border-line bg-panel2 p-6">
            <h2 id="del-h" className="font-display text-xl font-bold">Delete “{r.title}”?</h2>
            <p className="mt-2 text-sm text-muted">This release will be removed from the dashboard and library in this browser. The action can’t be undone.</p>
            <div className="mt-5 flex flex-wrap justify-end gap-2">
              <button ref={cancelRef} type="button" onClick={() => setConfirmingDelete(false)} className="rounded-full border border-line px-4 py-2 text-sm font-semibold hover:bg-panel">Keep it</button>
              <button
                type="button"
                className="rounded-full bg-bad px-4 py-2 text-sm font-bold text-ink"
                onClick={() => { onDelete(r.id); notify(`“${r.title}” deleted.`); window.location.hash = '#/library' }}
              >
                Yes, delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
