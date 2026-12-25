# PLAN v3 — FINAL GO-TO (25 Dec, screenshot analysis ke baad)

Category submitted: **Release Tracker**. Product: **MOONROOM** — studio ka mini-OS (IMDb nahi: discover nahi, manage karna hai).

## v4 addendum (25 Dec — 4 targeted refinements, scope same rakha hai)
1. **Posters:** 6 seeded releases ke liye title-matched bespoke poster assets `/public/posters/` mein (ek cohesive art system — palette + typography per release). Format build time pe quality dekh ke: raster mile toh WebP, warna same design ke SVG assets. Bina-cover user releases ke liye CSS/SVG fallback generator. Random stock art nahi.
2. **Stages final:** Music = Concept → Recording → Mix & Master → Artwork → Scheduled → Released. Film = Concept → Pre-production → Production → Post-production → Scheduled → Released. Stage ≠ Upcoming/Past: filter dimensions alag — Type (All/Music/Film) × Bucket (All/Upcoming/Past) × Search. Bucket derived: Released stage ya past-date = Past; future-date & not-released = Upcoming; past-date & not-released = **Overdue** badge (free, selector nahi). Simple New Release form P0.
3. **Media:** 3 music = real playable audio (local/verified source, build pe playback-test + licence note), 3 film = verified embeddable trailer (Blender IDs assume nahi — deployed link pe desktop+mobile test, fail toh poster + external Watch link fallback). Custom fancy player nahi — native controls, kaam kare bas.
4. **Public page layout:** `#/r/:id` pe sidebar + mobile bottom-nav hidden, sirf subtle `← Studio` link top-left. Fan-facing page aur dashboard = do alag products jaisi feel.
5. **Data rule:** seeded releases bundled data mein stable slug IDs ke saath (`#/r/midnight-signals`) — fresh browser/device pe bhi khulenge, localStorage pe dependent nahi. Lookup order: local edits pehle, phir seed fallback. Honest limitation README mein: dusre device pe seeded ka original version dikhega, local edits sirf same browser mein.
6. **Nahin chahiye (registration):** calendar, Spark, Cmd+K, Kanban drag, confetti — v3 decision stand karta hai.

## Screenshot analysis — kya steal, kya avoid
1. **Yeon dashboard (somosyeon.com)** — dark sidebar + stat cards (Active 04 / Next 15 Dias / Pending 14 / Completion 78%) + project cards with task progress bar (15/32). STEAL: stats row + progress-bar-as-readiness. AVOID: generic SaaS feel, red accent copy mat karo.
2. **Midnights countdown** — black hero, bade timer numbers (13d 05h 52m 45s), calendar peeche. STEAL: countdown ko hero banana — dashboard ka pehla impression. AVOID: calendar view (scope waste).
3. **Releases poster grid** — poster-first grid, har poster alag art. STEAL: Library = poster grid (rows nahi) — visual taste yahi dikhayega. AVOID: chhote unreadable labels, status-spam chips.
4. **ANA MAXIM film page** — full-bleed poster, title bottom-left, credits micro-text. STEAL: public release page ka cinematic layout exactly yehi. AVOID: dusre ke posters copy — apne CSS/SVG poster components banenge.
5. **Lovely workspace** — progress + "Recommended actions" checklist + collaborators. STEAL: readiness ko sirf % nahi, actionable missing-items list banana ("Credits pending hai → complete karo").

## Final screens (sirf 3.5 — isiliye 4 hrs mein ship hoga)
1. **Dashboard** — countdown hero (next upcoming release, live timer) + stats (Active / Next release / Pending assets / Avg readiness) + "Continue working" list (sabse kam-ready + sabse najdeek wale).
2. **Library** — poster grid, search + filter (All/Music/Film + stage filter), har card: poster, title, date, stage pill, readiness bar %.
3. **Workspace (detail drawer/page)** — stage stepper (click karke aage badhao), asset checklist (Cover/Media/Credits/Links = readiness %), missing items = recommended actions, Edit form, "Preview public page" + "Copy link" buttons.
4. **Public Release Page** `#/r/:id` — full-bleed poster, title, real player (neeche dekho), credits, useful links. Shareable hash-route, static deploy pe bhi chalega.

## Production stages (Gemini wala point — generic status nahi)
- Music: Concept → Recording → Mix & Master → Artwork → Distribution → Released
- Film: Script → Shoot → Edit → Color & Sound → Poster & Credits → Released
- Stage aur Readiness alag cheezein hain: stage = pipeline kahan hai, readiness = assets complete hain ya nahi. Dono dikhenge.

## P0 / P1 / SKIP (final)
- **P0:** CRUD, search+filters, stages, readiness checklist, localStorage, seed data (6 releases: 3 music + 3 film, readiness 25–100% spread), responsive.
- **P1:** countdown hero, cinematic public page, copy-link, poster artwork (local components).
- **SKIP (buzzkill features):** Spark/AI generator, Calendar, Cmd+K, Kanban drag, confetti — ye sab 3–4 hr mein core ko marega. README ke "What I'd add next" mein likh denge.

## Real-media rule (fake play button = fail)
- Music: real `<audio>` player — demo ke liye stable royalty-free sample URL, build time pe verify karke seed data mein dalenge (tutne wala hotlink nahi).
- Film: trailer embed/link field seed data mein; embeddable na mile toh poster + "Watch trailer" external link (fake player nahi).
- Play button dabane pe kuch bajna/ khulna chahiye — reviewer pehla click yahi karega.

## Honest limitation (hide nahi karenge — README + submission mein likha hoga)
Public page seeded releases pe kisi bhi device par khulega (data bundle mein hai). User ke banaye hue local releases sirf usi browser mein hain (localStorage) — unka copied link dusre device par data nahi le jayega. Production mein ye backend/DB se solve hoga.

## Time-box (kal)
0:00–0:45 setup + design system + seed data model · 0:45–2:00 Dashboard+Library+CRUD · 2:00–3:00 Workspace (stages+readiness)+Public page · 3:00–3:30 mobile test + real media verify · 3:30–4:00 deploy+GitHub+README+demo+submit. Cut order: pehle stats fancy, phir hero animation — core aur public page kabhi cut nahi.

## Demo script (90 sec)
Countdown hero → Library poster grid scroll → ek card kholo (stage stepper + readiness checklist tick karo, % badhta dikhao) → Preview public page (poster+player play karke dikhao) → Copy link → mobile view end.
