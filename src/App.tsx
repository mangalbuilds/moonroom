import { useCallback, useEffect, useState } from 'react'
import { useHashRoute, useReleases } from './hooks'
import { Dashboard } from './pages/Dashboard'
import { Library } from './pages/Library'
import { Workspace } from './pages/Workspace'
import { PublicPage } from './pages/PublicPage'
import { ReleaseForm } from './components/ReleaseForm'
import { EmptyState } from './components/ui'

function StudioLayout({ route, storageError, notify, children }: {
  route: string
  storageError: string | null
  notify: (m: string) => void
  children: React.ReactNode
}) {
  const nav = [
    { href: '#/', label: 'Dashboard', match: route === '/' },
    { href: '#/library', label: 'Library', match: route.startsWith('/library') || route.startsWith('/release/') },
    { href: '#/new', label: 'New release', match: route === '/new' },
  ]
  return (
    <div className="min-h-svh lg:grid lg:grid-cols-[240px_1fr]">
      <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="studio-ambient-blob absolute -top-36 right-[8%] h-[26rem] w-[26rem] rounded-full" style={{ background: 'radial-gradient(circle, rgba(233,196,106,0.13) 0%, transparent 65%)' }} />
        <div className="studio-ambient-blob absolute -bottom-40 left-[28%] h-96 w-96 rounded-full" style={{ animationDelay: '-9s', background: 'radial-gradient(circle, rgba(45,212,191,0.10) 0%, transparent 65%)' }} />
        <div className="moonroom-stars absolute -inset-10 opacity-50" />
      </div>
      <aside className="sticky top-0 z-10 hidden h-svh flex-col border-r border-line bg-panel px-4 py-6 lg:flex" aria-label="Studio">
        <a href="#/" className="flex items-center gap-2.5 px-2">
          <span aria-hidden className="flex h-9 w-9 items-center justify-center rounded-full bg-moon text-lg text-ink">☾</span>
          <span className="font-display text-xl font-bold tracking-wide">MOONROOM</span>
        </a>
        <nav className="mt-10 space-y-1" aria-label="Studio sections">
          {nav.map((n) => (
            <a
              key={n.href} href={n.href} aria-current={n.match ? 'page' : undefined}
              className={`block rounded-lg px-3 py-2.5 text-sm font-semibold transition ${n.match ? 'bg-panel2 text-moon' : 'text-muted hover:bg-panel2 hover:text-cream'}`}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <p className="mt-auto px-2 text-xs leading-relaxed text-muted">
          Internal workspace for the studio team. Public pages open without the sidebar — try “Preview public page” on any release.
        </p>
      </aside>

      <div className="relative z-10 min-w-0 pb-24 lg:pb-0">
        <div key={route} className="page-in mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
          {storageError && (
            <p role="alert" className="mb-5 rounded-xl border border-warn/40 bg-warn/10 px-4 py-3 text-sm text-warn">{storageError}</p>
          )}
          {children}
        </div>
      </div>

      <nav aria-label="Studio sections mobile" className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-panel/95 backdrop-blur lg:hidden">
        <div className="mx-auto grid max-w-lg grid-cols-3">
          {nav.map((n) => (
            <a
              key={n.href} href={n.href} aria-current={n.match ? 'page' : undefined}
              className={`py-3.5 text-center text-sm font-semibold ${n.match ? 'text-moon' : 'text-muted'}`}
            >
              {n.label === 'New release' ? '+ New' : n.label}
            </a>
          ))}
        </div>
      </nav>
      <span className="sr-only">{typeof notify === 'function' ? '' : ''}</span>
    </div>
  )
}

export default function App() {
  const route = useHashRoute()
  const { releases, upsert, remove, storageError } = useReleases()
  const [toast, setToast] = useState<string | null>(null)

  const notify = useCallback((msg: string) => setToast(msg), [])
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 3600)
    return () => clearTimeout(t)
  }, [toast])

  const isPublic = route.startsWith('/r/')
  const publicId = isPublic ? decodeURIComponent(route.slice(3).split('?')[0]) : ''
  const sharedParam = isPublic ? new URLSearchParams(route.slice(3).split('?')[1] ?? '').get('d') : null
  const workspaceId = route.startsWith('/release/') ? decodeURIComponent(route.slice('/release/'.length)) : ''

  let page: React.ReactNode
  if (isPublic) {
    page = <PublicPage id={publicId} releases={releases} sharedParam={sharedParam} />
  } else if (route === '/' || route === '') {
    page = <Dashboard releases={releases} />
  } else if (route === '/library') {
    page = <Library releases={releases} />
  } else if (route === '/new') {
    page = (
      <div className="mx-auto max-w-2xl space-y-5">
        <header>
          <h1 className="font-display text-3xl font-bold">New release</h1>
          <p className="mt-1 text-sm text-muted">Add a song or film to the studio pipeline. It appears in the library immediately and is saved in this browser.</p>
        </header>
        <section className="rounded-2xl border border-line bg-panel p-5" aria-label="New release form">
          <ReleaseForm
            existingIds={releases.map((r) => r.id)}
            onCancel={() => { window.location.hash = '#/library' }}
            onSubmit={(r) => { upsert(r); notify(`“${r.title}” added to the library.`); window.location.hash = `#/release/${r.id}` }}
          />
        </section>
      </div>
    )
  } else if (workspaceId) {
    page = (
      <Workspace
        release={releases.find((r) => r.id === workspaceId)}
        releases={releases}
        onUpdate={upsert}
        onDelete={remove}
        notify={notify}
      />
    )
  } else {
    page = (
      <EmptyState
        title="Page not found"
        body="This corner of Moonroom doesn’t exist. The dashboard will take you somewhere real."
        action={<a href="#/" className="rounded-full bg-moon px-5 py-2.5 text-sm font-bold text-ink">← Dashboard</a>}
      />
    )
  }

  return (
    <>
      {isPublic ? page : (
        <StudioLayout route={route} storageError={storageError} notify={notify}>
          {page}
        </StudioLayout>
      )}
      {toast && (
        <div role="status" aria-live="polite" className="fixed inset-x-4 bottom-24 z-50 mx-auto w-fit max-w-md rounded-full border border-moon/40 bg-panel2 px-5 py-3 text-center text-sm font-semibold shadow-2xl lg:bottom-6">
          {toast}
        </div>
      )}
    </>
  )
}
