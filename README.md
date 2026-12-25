# MOONROOM — Studio Release Workspace

A release-management workspace for a film & music studio: track every song and
short film through its real production pipeline, see at a glance which assets
are still missing, and open a cinematic public page for any release.

Built for **The Moon Devs** "Studio Tool" challenge (Option 3 — Release Tracker).

**▶ Demo video:** https://youtu.be/rdBLOpFEq-U (44s cinematic trailer with AI voiceover)
**Live:** https://moonroom.hellovance.pro/

## What it does

- **Dashboard** — live countdown to the next release, studio stats (active
  projects, pending assets, average readiness), and a "continue working" list.
- **Library** — poster-first grid of all releases with search and filters
  (Music/Film × All/Upcoming/Past). Upcoming/Past is derived from stage + date,
  never stored, so a passed date shows an **Overdue** badge instead of drifting.
- **Workspace** — per-release production pipeline (separate Music and Film
  stage tracks), an asset checklist (cover, media, credits, links) that drives
  the Readiness %, and "recommended actions" listing what is still missing.
  Stage and readiness update independently.
- **Full CRUD** — create, edit and delete (with confirmation) releases; every
  change updates the dashboard and library immediately and persists in the
  browser via `localStorage`.
- **Public release pages** (`#/r/<slug>`) — poster beside the title over a
  blurred poster backdrop, a custom working audio player or trailer embed,
  credits and useful links, with all studio navigation hidden. Seeded demo
  releases ship with the app, so their public links work in any fresh browser
  or device.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

Production build + preview (this is how it was verified):

```bash
npm run build
npm run preview    # http://localhost:4173
```

Optional automated browser verification (headless Chrome, 29 checks covering
CRUD, persistence, filters, playback, responsive overflow, magic share links
and fresh-context public pages):

```bash
npm run preview -- --port 4173 --strictPort   # in one terminal
node scripts/verify.mjs                        # in another (macOS Chrome path)
```

## Tech

React + TypeScript + Vite + Tailwind CSS v4. Hash-based routing so public
pages work from any static host with no server rewrites. No backend — by design.

## Honest limitations (prototype scope)

- **Local edits stay local — with shareable snapshot links.** Releases you
  create/edit are stored in that browser's `localStorage` (no account, no
  syncing between devices). Seeded demo releases ship with the app, so their
  short public links render from bundled data anywhere. For releases you
  create, "Copy public link" produces a longer *magic link* with the release
  encoded into the URL (`#/r/<slug>?d=…`), so that copied link opens on any
  device — but it is a frozen snapshot: later edits don't change links copied
  earlier, and the creator's browser always shows its live local version.
  A real deployment would put the catalogue behind a small API/database.
- **Demo media.** Music previews are 60-second cuts of SoundHelix demo tracks
  stored in `public/media/`; film trailers are Creative-Commons open movies
  from the Blender Foundation (Sintel, Tears of Steel, Big Buck Bunny),
  embed-verified before shipping. In production each fictional release would
  carry its own master/trailer.
- **Posters** for the six seeded releases are an original local SVG poster
  system in `public/posters/` (one cohesive visual language). New releases get
  a generated fallback poster in a chosen palette.

## What I'd add next

Backend persistence + accounts so the whole team shares one pipeline (magic
links already make individual releases portable — a database would replace
snapshots with live shared data), upload handling for real cover art/audio,
and an AI "Spark" pass that drafts titles, descriptions and hashtags from the
release brief.
