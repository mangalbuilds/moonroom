import { useCallback, useEffect, useState } from 'react'
import type { Release } from './types'
import { SEED_RELEASES } from './data'

const KEY = 'moonroom-releases-v1'

/**
 * Releases live in localStorage (no backend by design).
 * Corrupt/unavailable storage falls back to the bundled seed catalogue
 * and surfaces `storageError` so the UI can tell the user honestly.
 */
export function useReleases() {
  const [releases, setReleases] = useState<Release[]>(() => SEED_RELEASES)
  const [storageError, setStorageError] = useState<string | null>(null)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (!Array.isArray(parsed)) throw new Error('stored data is not a list')
        setReleases(parsed as Release[])
      }
    } catch {
      setStorageError('Saved studio data could not be read in this browser, so the demo catalogue is shown instead. Changes may not persist.')
      setReleases(SEED_RELEASES)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const save = useCallback((next: Release[]) => {
    setReleases(next)
    try {
      localStorage.setItem(KEY, JSON.stringify(next))
      setStorageError(null)
    } catch {
      setStorageError('This browser refused to save changes (storage unavailable or full). Your edits will last only for this session.')
    }
  }, [])

  const upsert = useCallback((r: Release) => {
    setReleases((prev) => {
      const next = prev.some((x) => x.id === r.id) ? prev.map((x) => (x.id === r.id ? r : x)) : [r, ...prev]
      try { localStorage.setItem(KEY, JSON.stringify(next)); setStorageError(null) } catch { setStorageError('This browser refused to save changes. Edits will last only for this session.') }
      return next
    })
  }, [])

  const remove = useCallback((id: string) => {
    setReleases((prev) => {
      const next = prev.filter((x) => x.id !== id)
      try { localStorage.setItem(KEY, JSON.stringify(next)); setStorageError(null) } catch { setStorageError('This browser refused to save changes. Edits will last only for this session.') }
      return next
    })
  }, [])

  return { releases, upsert, remove, reset: () => save(SEED_RELEASES), storageError }
}

/** Live ticking clock for the countdown hero. */
export function useNow(intervalMs = 1000): Date {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), intervalMs)
    return () => clearInterval(t)
  }, [intervalMs])
  return now
}

/** Hash router: '' | '/' dashboard, '/library', '/release/:id', '/r/:id', '/new' */
export function useHashRoute(): string {
  const [hash, setHash] = useState(() => window.location.hash || '#/')
  useEffect(() => {
    const on = () => { setHash(window.location.hash || '#/'); window.scrollTo({ top: 0 }) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return hash.replace(/^#/, '') || '/'
}

export function publicUrl(id: string): string {
  return `${window.location.origin}${window.location.pathname}#/r/${id}`
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    try {
      const ta = document.createElement('textarea')
      ta.value = text
      ta.style.position = 'fixed'; ta.style.opacity = '0'
      document.body.appendChild(ta); ta.select()
      const ok = document.execCommand('copy')
      document.body.removeChild(ta)
      return ok
    } catch { return false }
  }
}
