import { useEffect, useRef, useState } from 'react'

function fmt(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}

/** Custom dark-gold audio player wrapping a real <audio> element. */
export function AudioPlayer({ src, title, onPlayingChange }: { src: string; title: string; onPlayingChange?: (playing: boolean) => void }) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [current, setCurrent] = useState(0)
  const [duration, setDuration] = useState(0)
  const [error, setError] = useState(false)

  useEffect(() => {
    const a = audioRef.current
    if (!a) return
    const onMeta = () => setDuration(a.duration || 0)
    const onTime = () => setCurrent(a.currentTime)
    const onEnd = () => { setPlaying(false); onPlayingChange?.(false) }
    const onPlay = () => { setPlaying(true); onPlayingChange?.(true) }
    const onPause = () => { setPlaying(false); onPlayingChange?.(false) }
    const onErr = () => setError(true)
    a.addEventListener('loadedmetadata', onMeta)
    a.addEventListener('timeupdate', onTime)
    a.addEventListener('ended', onEnd)
    a.addEventListener('play', onPlay)
    a.addEventListener('pause', onPause)
    a.addEventListener('error', onErr)
    return () => {
      a.removeEventListener('loadedmetadata', onMeta)
      a.removeEventListener('timeupdate', onTime)
      a.removeEventListener('ended', onEnd)
      a.removeEventListener('play', onPlay)
      a.removeEventListener('pause', onPause)
      a.removeEventListener('error', onErr)
    }
  }, [])

  function togglePlay() {
    const a = audioRef.current
    if (!a) return
    if (a.paused) {
      a.play().catch(() => setError(true))
    } else {
      a.pause()
    }
  }

  function toggleMute() {
    const a = audioRef.current
    if (!a) return
    a.muted = !a.muted
    setMuted(a.muted)
  }

  function onSeek(e: React.ChangeEvent<HTMLInputElement>) {
    const a = audioRef.current
    const v = Number(e.target.value)
    if (a && Number.isFinite(v)) {
      a.currentTime = v
      setCurrent(v)
    }
  }

  return (
    <div className="rounded-2xl border border-moon/25 bg-[#171208] px-4 py-4 shadow-[inset_0_1px_0_rgba(233,196,106,.15)]">
      <audio ref={audioRef} src={src} preload="metadata" aria-label={`Audio preview for ${title}`} />
      <div className="flex items-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? `Pause preview of ${title}` : `Play preview of ${title}`}
          aria-pressed={playing}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-moon text-xl font-bold text-ink shadow-[0_6px_18px_rgba(233,196,106,.35)] transition hover:bg-moon-soft active:scale-95"
        >
          <span aria-hidden>{playing ? '❚❚' : '▶'}</span>
        </button>
        <div aria-hidden className="hidden h-8 shrink-0 items-end gap-1 sm:flex">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="eq-bar w-1.5 rounded-full bg-moon"
              style={{ height: '100%', animationDelay: `${i * 0.14}s`, animationPlayState: playing ? 'running' : 'paused', opacity: playing ? 1 : 0.35 }}
            />
          ))}
        </div>
        <div className="min-w-0 flex-1">
          <label htmlFor="audio-seek" className="sr-only">Seek in {title} preview</label>
          <input
            id="audio-seek"
            type="range"
            min={0}
            max={duration || 0}
            step={0.1}
            value={current}
            onChange={onSeek}
            aria-valuetext={`${fmt(current)} of ${fmt(duration)}`}
            className="w-full accent-[#e9c46a]"
          />
          <div className="mt-0.5 flex justify-between text-xs tabular-nums text-cream/70">
            <span aria-live="off">{fmt(current)}</span>
            <span>{fmt(duration)}</span>
          </div>
        </div>
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? 'Unmute preview' : 'Mute preview'}
          aria-pressed={muted}
          className="shrink-0 rounded-full border border-moon/30 px-3 py-2 text-sm font-semibold text-moon transition hover:bg-moon/10"
        >
          <span aria-hidden>{muted ? '🔇' : '🔊'}</span>
          <span className="ml-1 hidden sm:inline">{muted ? 'Muted' : 'Mute'}</span>
        </button>
      </div>
      {error && (
        <p role="alert" className="mt-3 text-sm text-bad">
          The preview could not be played right now. <a href={src} className="underline text-moon">Open the audio file directly</a>.
        </p>
      )}
      <div className="sr-only" aria-live="polite">{playing ? 'Playing preview' : 'Preview paused'}</div>
    </div>
  )
}
