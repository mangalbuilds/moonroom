# MOONROOM — Demo Video Director Plan

**Product:** Moonroom (Release Tracker for The Moon Devs studio) · **Live:** https://moonroom.hellovance.pro/ · **Repo:** https://github.com/mangalbuilds/moonroom
**Format:** Screen recording + voiceover only. **No facecam.** Har clip alag record karo, galti ho toh delete karke dobara — tension nahi.

## 1. Recording plan

| Clip # | Name | Screen / section | Duration |
|---|---|---|---|
| 01 | Hook + Dashboard | Live site Dashboard — countdown hero | ~15 sec |
| 02 | Library posters | Library grid — hover shine, Film filter | ~18 sec |
| 03 | Workspace real kaam | Midnight Signals workspace — stage + checklist | ~18 sec |
| 04 | Public page + player | `#/r/midnight-signals` — Play dabao, vinyl/EQ | ~18 sec |
| 05 | Magic link proof | Workspace copy link → Incognito paste → page khulta hai | ~22 sec |
| 06 | Mobile proof | Same public page, mobile width | ~10 sec |
| 07 | Engineering proof (OPTIONAL bonus) | Terminal — build + verify output | ~12 sec |

**Final combined length:** ~1 min 53 sec (sab clips mila ke) — brief ke 1–2 minute cap ke andar safe buffer ke saath. Clip 07 skip kar doge toh ~1:41.

## 2. Setup checklist

- [ ] Clean browser window — sirf Moonroom tabs, koi random tab nahi
- [ ] Live product open: https://moonroom.hellovance.pro/
- [ ] Do Not Disturb ON (macOS notification center se)
- [ ] Browser fullscreen: `Cmd+Ctrl+F`
- [ ] Ye script phone ya dusri screen pe open rakho
- [ ] Mic select karo: `Cmd+Shift+5` → Options → apna mic
- [ ] **Pehle 10-sec audio test clip record karke suno** (mic sahi jagah hai ya nahi)
- [ ] Clip 05 se pehle: normal window mein ek test release bana ke rakho (naam: `Chandni Raat (Demo)`, date future, audio URL `/media/track-2.mp3`, ek Spotify link row) — recording mein form bharna nahi hai, seedha copy-link wala moment dikhana hai
- [ ] Incognito window pehle se khula rakho (Clip 05 ke liye)

## 3. Director guide per clip

### Clip 01 — Hook + Dashboard (~15 sec)
![Dashboard — countdown hero](shots/01-dashboard.png)

| Kya bolna hai | Mouse action |
|---|---|
| "Ye hai Moonroom — ek chhota sa studio OS, jo maine The Moon Devs ke liye banaya hai." | Dashboard pe khade raho, mouse screen ke beech mein |
| "Upar dikh raha hai next release ka live countdown — har second update hota hai." | Mouse countdown numbers ke upar le jao |
| "Neeche stats hain — kitne projects active hain, kitne assets pending hain." | Neeche stats cards pe dheere scroll |

**Recording stop. Save as `01-dashboard.mov`**

### Clip 02 — Library posters (~18 sec)
![Library — poster grid](shots/02-library.png)

| Kya bolna hai | Mouse action |
|---|---|
| "Ye hai Release Library — studio ke saare songs aur films, posters ke saath." | Library tab click karo, thodi der ruk ke posters dikhao |
| "Hover karne pe poster shine karta hai, aur har card pe readiness percent dikhta hai." | Kisi poster pe mouse ghuma ke rakho |
| "Sirf films dekhne ke liye Film filter — bas, teeno films saamne. Ek click mein." | Film filter dabao, cards ruk ke dikhao |

**Recording stop. Save as `02-library.mov`**

### Clip 03 — Workspace, asal kaam (~18 sec)
![Workspace — stage stepper aur checklist](shots/03-workspace.png)

| Kya bolna hai | Mouse action |
|---|---|
| "Kisi bhi release pe click karo — ye uska workspace hai." | Midnight Signals card click karo |
| "Upar production stages hain — Concept se Recording, Mix, Artwork, Scheduled, Released." | Stage pills pe mouse ghumao (click mat karo yahan) |
| "Aur neeche asset checklist — jaise main Credits tick karta hun, readiness 75 se 100 ho jati hai." | Credits checkbox tick karo, readiness number pe mouse rakho |

**Recording stop. Save as `03-workspace.mov`**
*(Note: tick karne se pehle readiness 75% dikhegi — wahi dikhana hai, perfect moment hai.)*

### Clip 04 — Public page + player (~18 sec)
![Public page — poster, vinyl aur custom player](shots/04-public-music.png)

| Kya bolna hai | Mouse action |
|---|---|
| "Aur ye hai usi release ki public page — fans ke liye, bilkul alag feel ke saath." | "Preview public page" click karo |
| "Poster ke peeche dekho — vinyl record hai, Play dabate hi ghoomna shuru ho jata hai." | Gold Play button dabao, 3–4 second baja ke dikhao |
| "Player bhi custom hai — seek bar, time, mute, sab kaam karta hai." | Seek bar thoda drag karo, phir Pause |

**Recording stop. Save as `04-public-music.mov`**

### Clip 05 — Magic link proof (~22 sec)
*Prep (recording se pehle): normal window mein test release bana ke uske workspace pe khade ho.*

![Magic link — fresh browser mein bani hui release ka public page](shots/05-magic-link-fresh.png)

| Kya bolna hai | Mouse action |
|---|---|
| "Ab sabse khaas cheez. Ye maine abhi ek test release banaya hai — iska koi server pe data nahi hai." | Test release ke workspace pe khade raho |
| "Copy public link dabata hun — link ke andar release ka data encode ho jata hai." | Copy public link dabao, toast dikhao |
| "Ab dusri window — Incognito — jahan iska koi data hi nahi hai. Link paste kiya…" | Incognito tab pe address bar mein paste + Enter |
| "…aur page khul gaya. Matlab ye link kahin bhi khulega." | Page thoda scroll karke Listen section dikhao |

**Recording stop. Save as `05-magic-link.mov`**

### Clip 06 — Mobile proof (~10 sec)
![Mobile — public page](shots/06-mobile-public.png)

| Kya bolna hai | Mouse action |
|---|---|
| "Mobile pe bhi sab same hai — poster, player, credits, sab sahi fit hota hai." | Phone view mein page upar se neeche dheere scroll karo |

**Recording stop. Save as `06-mobile.mov`**
*(Mobile recording ke liye: phone pe site khol ke local recording, ya browser mein Cmd+Opt+I → device toolbar se phone width. Dono chalega.)*

### Clip 07 — Engineering proof, OPTIONAL bonus (~12 sec)
Terminal window, pehle se chala ke rakha hua output (Section 4 ke commands). Sirf tab record karo jab upar ke 6 clips pakke ho jayein.

| Kya bolna hai | Mouse action |
|---|---|
| "Aur ye asal proof hai — production build saaf pass hota hai, aur mere 29 automated browser checks bhi, zero errors ke saath." | Terminal output pe mouse ghumao, `TOTAL: 29 checks, 0 failed` line pe ruk jao |

**Recording stop. Save as `07-engineering-proof.mov`**

## 4. Pre-record commands (Clip 07 ke liye — output is session mein verify kiya gaya hai)

Terminal mein pehle se chala ke output ready rakho, clip mein sirf dikhana hai:

```bash
npm run build
node scripts/verify.mjs | tail -5
```

Expected output (aakhiri lines, hash/size thoda vary ho sakta hai):

```
dist/assets/index-9dHnfAJJ.js   269.36 kB │ gzip: 82.74 kB
✓ built in 95ms
PASS  Magic link opens user release in FRESH context (no localStorage)
PASS  Malformed share data does not crash (not-found)
CONSOLE ERRORS (filtered): none
TOTAL: 29 checks, 0 failed
```

Note: `scripts/verify.mjs` localhost preview (port 4173) pe chalta hai — pehle `npm run preview -- --port 4173` chala ke rakho. Demo screenshots is doc ke liye `scripts/capture-demo.mjs` se capture kiye gaye the (asal app ke, koi fake diagram nahi).

## 5. Join / export

1. Saare clips ek folder mein rakho: `01-dashboard.mov` … `06-mobile.mov` (aur `07-…` agar banaya).
2. Merge (FFmpeg is machine pe available hai, version 7.1):
   ```bash
   printf "file '%s'\n" 01-dashboard.mov 02-library.mov 03-workspace.mov 04-public-music.mov 05-magic-link.mov 06-mobile.mov > clips.txt
   ffmpeg -f concat -safe 0 -i clips.txt -c copy moonroom-demo.mp4
   ```
   (Clip 07 banaya ho toh use bhi list mein last mein jod dena.)
3. Export ke baad `moonroom-demo.mp4` ko poora ek baar dekh lo — cut saaf hain ya nahi, awaaz har clip mein sahi hai ya nahi.
4. Koi music/transitions/animation mat lagao. Clean cuts hi professional lagte hain.
5. Upload: Loom, YouTube (unlisted) ya Drive — aur portal mein live link ke saath ye video link bhi de dena. (Brief ne file-size cap nahi diya, isliye koi size target invent nahi kiya gaya.)

## 6. Progress tracker

Start sirf **Clip 01** se karo. Galti ho toh delete karke dobara — ye normal hai, tension nahi.

- [ ] 01 — Dashboard hook (~15s)
- [ ] 02 — Library posters + filter (~18s)
- [ ] 03 — Workspace stage/checklist (~18s)
- [ ] 04 — Public page + player play (~18s)
- [ ] 05 — Magic link incognito proof (~22s)
- [ ] 06 — Mobile view (~10s)
- [ ] 07 — Engineering proof, OPTIONAL (~12s)

**Progress: 0/7 clips done**

## 7. Accuracy guardrails (camera pe kya bolna hai, kya nahi)

- ✅ **Bol sakte ho (sab verify kiya hai):** 6 demo releases; live countdown; 29 automated browser checks, 0 failed, 0 console errors; magic link fresh browser mein khulta hai; saare platform links test kiye hue hain.
- ⚠️ **Camera pe 1 line mein disclose karna (honesty = professional):** Clip 04 mein bol dena — *"Ye 60-second preview hai"* (player ke neeche likha bhi hai). Clip 05 ke baad ya last mein ek line: *"Ye prototype browser mein save hota hai — asal product mein backend aayega."*
- ❌ **Ye mat bolna:** "production-ready", "kabhi fail nahi hota", "bilkul secure" — ye absolute claims prove nahi hain. "Test kiya hai, kaam karta hai" kaafi hai.
- Demo music previews SoundHelix demo tracks ke cuts hain aur film trailers Blender open movies ke hain — README mein pehle se likha hai; camera pe jhootha claim mat banana ki ye asal artist ke gaane hain.
- Total runtime ~1:53 rakho — 2 minute cap ke andar buffer ke saath.
