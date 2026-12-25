import type { Release } from './types'

/**
 * Bundled demo catalogue. These releases (and their public pages via
 * `#/r/<id>`) work in any fresh browser because they ship with the app —
 * localStorage only stores edits made on top of them.
 * Demo media: 60-second audio previews (SoundHelix demo tracks, trimmed
 * locally for this prototype) and CC open-movie trailers by the Blender
 * Foundation, embed-verified at build time.
 */
export const SEED_RELEASES: Release[] = [
  {
    id: 'midnight-signals',
    title: 'Midnight Signals',
    type: 'Music',
    date: '2026-12-30',
    stage: 'Scheduled',
    genre: 'Indie Electronic',
    artist: 'Elena Reyes',
    description:
      'A late-night drive through a city that never quite sleeps. Synths, tape hiss and a heartbeat kick — Midnight Signals is Elena Reyes at her most nocturnal.',
    credits: 'Written & produced by Elena Reyes. Mixed by T. Alvarez. Mastered at Moonroom Studios.',
    mediaRef: '/media/track-1.mp3',
    links: [
      { label: 'YouTube', url: 'https://www.youtube.com/results?search_query=Midnight+Signals+Elena+Reyes' },
      { label: 'Spotify', url: 'https://open.spotify.com/search/Midnight%20Signals%20Elena%20Reyes' },
      { label: 'Apple Music', url: 'https://music.apple.com/us/search?term=Midnight%20Signals%20Elena%20Reyes' },
      { label: 'Bandcamp', url: 'https://bandcamp.com/search?q=Midnight+Signals+Elena+Reyes' },
    ],
    checklist: { cover: true, media: true, credits: false, links: true },
    posterFile: '/posters/midnight-signals.svg',
    posterPalette: 'amber',
  },
  {
    id: 'after-the-rain',
    title: 'After the Rain',
    type: 'Film',
    date: '2027-01-02',
    stage: 'Post-production',
    genre: 'Short Film · Drama',
    artist: 'Dir. Sara Lindqvist',
    description:
      'Twenty minutes after the storm, two strangers share the last dry bench in the city. A quiet short film about what rain washes away — and what it leaves behind.',
    credits: 'Directed by Sara Lindqvist. Starring M. Okafor & J. Vidal. Cinematography by P. Rahman.',
    mediaRef: 'HOfdboHvshg',
    links: [
      { label: 'Watch the trailer on YouTube', url: 'https://www.youtube.com/watch?v=HOfdboHvshg' },
      { label: 'IMDb', url: 'https://www.imdb.com/find?q=After+the+Rain+short+film' },
    ],
    checklist: { cover: true, media: true, credits: true, links: false },
    posterFile: '/posters/after-the-rain.svg',
    posterPalette: 'teal',
  },
  {
    id: 'monsoon-letters',
    title: 'Monsoon Letters',
    type: 'Music',
    date: '2027-01-18',
    stage: 'Mix & Master',
    genre: 'Indie Folk',
    artist: 'Arjun Mehta',
    description:
      'Field recordings from a Kochi monsoon folded into fingerpicked guitar and harmonium. Unsent letters, finally delivered as songs.',
    credits: 'Songs by Arjun Mehta. Arrangements by L. D’Souza. (Full credits pending sign-off.)',
    mediaRef: '/media/track-2.mp3',
    links: [
      { label: 'YouTube', url: 'https://www.youtube.com/results?search_query=Monsoon+Letters+Arjun+Mehta' },
      { label: 'Spotify', url: 'https://open.spotify.com/search/Monsoon%20Letters%20Arjun%20Mehta' },
      { label: 'Apple Music', url: 'https://music.apple.com/us/search?term=Monsoon%20Letters%20Arjun%20Mehta' },
      { label: 'Bandcamp', url: 'https://bandcamp.com/search?q=Monsoon+Letters+Arjun+Mehta' },
    ],
    checklist: { cover: true, media: true, credits: false, links: false },
    posterFile: '/posters/monsoon-letters.svg',
    posterPalette: 'sage',
  },
  {
    id: 'the-last-reel',
    title: 'The Last Reel',
    type: 'Film',
    date: '2027-02-14',
    stage: 'Production',
    genre: 'Short Film · Thriller',
    artist: 'Dir. Nia Carter',
    description:
      'A projectionist discovers one final unlabelled reel in the booth — and an audience that insists the screening must go on. Currently in production.',
    credits: 'Directed by Nia Carter. Crew list in draft pending production office.',
    mediaRef: '',
    links: [],
    checklist: { cover: false, media: true, credits: false, links: false },
    posterFile: '/posters/the-last-reel.svg',
    posterPalette: 'rust',
  },
  {
    id: 'paper-moons',
    title: 'Paper Moons',
    type: 'Music',
    date: '2026-12-12',
    stage: 'Released',
    genre: 'Dream Pop',
    artist: 'June Harbor',
    description:
      'June Harbor’s dream-pop single about folding constellations out of old train tickets. Out now everywhere.',
    credits: 'Written by June Harbor. Produced by R. Sato. Released via Moonroom Records.',
    mediaRef: '/media/track-3.mp3',
    links: [
      { label: 'YouTube', url: 'https://www.youtube.com/results?search_query=Paper+Moons+June+Harbor' },
      { label: 'Spotify', url: 'https://open.spotify.com/search/Paper%20Moons%20June%20Harbor' },
      { label: 'Apple Music', url: 'https://music.apple.com/us/search?term=Paper%20Moons%20June%20Harbor' },
      { label: 'Bandcamp', url: 'https://bandcamp.com/search?q=Paper+Moons+June+Harbor' },
    ],
    checklist: { cover: true, media: true, credits: true, links: true },
    posterFile: '/posters/paper-moons.svg',
    posterPalette: 'rose',
  },
  {
    id: 'salt-and-smoke',
    title: 'Salt and Smoke',
    type: 'Film',
    date: '2026-11-28',
    stage: 'Released',
    genre: 'Short Film · Documentary',
    artist: 'Dir. Tomas Eriksen',
    description:
      'On a wind-battered island, the last smokehouse family fights one final season. A documentary short, now streaming in festivals worldwide.',
    credits: 'Directed by Tomas Eriksen. Produced by Moonroom Films. Music by A. Mehta.',
    mediaRef: 'YE7VzlLtp-4',
    links: [
      { label: 'Watch the film on YouTube', url: 'https://www.youtube.com/watch?v=YE7VzlLtp-4' },
      { label: 'IMDb', url: 'https://www.imdb.com/find?q=Salt+and+Smoke+short+film' },
    ],
    checklist: { cover: true, media: true, credits: true, links: true },
    posterFile: '/posters/salt-and-smoke.svg',
    posterPalette: 'slate',
  },
]

export const POSTER_PALETTES: Record<string, { from: string; to: string; glow: string; label: string }> = {
  amber: { from: '#2b1d05', to: '#8a5a12', glow: '#e9c46a', label: 'Moon Amber' },
  teal: { from: '#04201f', to: '#0f5b57', glow: '#7fe0d4', label: 'Rain Teal' },
  sage: { from: '#141f10', to: '#3d5c33', glow: '#b7dd9a', label: 'Monsoon Sage' },
  rust: { from: '#24100a', to: '#7c3319', glow: '#f2a07a', label: 'Reel Rust' },
  rose: { from: '#260d1c', to: '#7d2653', glow: '#f2a7c8', label: 'Paper Rose' },
  slate: { from: '#10151f', to: '#3b4c63', glow: '#aec6e8', label: 'Salt Slate' },
}
