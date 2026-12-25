# SPEC — Moonroom cinematic trailer (44s, v3)

Picked storyline: **A — The Midnight Premiere** (pain-first hook → reveal → real UI proof → payoff → end card).
Alternatives saved in STORYLINES.md.

## Reference (inspiration only — no footage, copy or assets reused)
ContentBeta, "8 Best SaaS Promo Video Examples | B2B Promo Videos" (youtube.com/watch?v=QTA-DVCdoeE).
Patterns taken: pain-before-product opener, one-message discipline, beat-synced cuts/type. Credited on the end card.

## Numbers
- Canvas: 1920×1080, 30fps, 44.0s total. Scenes: T1 0–3s tension · S1 3–7.5s moonrise · DASH 7.5–11.5s dashboard push-in · S2 11.5–19s library · S3 19–23s workspace before/after crossfade (75%→100%) · S4 23–28.8s public page REAL recording (play + scroll) · MOB 28.8–32.8s mobile · S5 32.8–44s magic link + end card.
- v3 fixes (Gemini review): magic-link claim verified live on fresh browser; workspace/public now show real interaction (public = recorded clip; workspace = before/after real states crossfade at tick moment — direct <video> for dash/ws rendered black due renderer seek race, stills pair is the reliable equivalent); dashboard countdown + mobile scenes added; captions repositioned clear of checkboxes/player.
- Palette (from product): ground #0a0d12, cream #f3ede0, moon gold #e9c46a, panel #12161e.
- Type: Playfair Display (display, bundled) + Inter (UI text, bundled). Titles ≤6 words/line.
- Camera moves 0.4–0.6s ease, holds on action; screenshot push-ins slow (9s, scale 1.0→1.09).
- Sound (after HeyGen sign-in): natural human voiceover (short lines, never repeats on-screen text word-for-word) + cinematic music bed ducked under voice.
- All visuals are the real product: captured screenshots in assets/ (../shots) + product posters. No invented UI.
- Claims on screen trace to the app: countdown, readiness %, magic share link — all verified features. No "seamless/effortless" words.

## BANNED by default
Dark void with floating bits as the whole film (intro only, then real UI) · fade+slide-up on everything · three-card feature row · docked corner logo ·title over dimmed screenshot as a substitute for showing the product.
