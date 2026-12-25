import puppeteer from 'puppeteer-core'
import fs from 'node:fs'

const BASE = 'http://localhost:4173'
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
fs.mkdirSync('/tmp/moon-shots', { recursive: true })
const errors = []
const results = []
const check = (name, ok, extra = '') => { results.push(`${ok ? 'PASS' : 'FAIL'}  ${name}${extra ? ' — ' + extra : ''}`); if (!ok) errors.push(name) }

const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] })
const page = await browser.newPage()
const consoleErrors = []
page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()) })
page.on('pageerror', (e) => consoleErrors.push('PAGEERROR: ' + e.message))
page.on('requestfailed', (r) => { if (!r.url().includes('youtube') && !r.url().includes('google') && !r.failure()?.errorText.includes('ERR_ABORTED')) consoleErrors.push('REQFAIL: ' + r.url() + ' ' + (r.failure()?.errorText||'')) })
page.on('response', (r) => { if (r.status() >= 400 && !r.url().includes('youtube') && !r.url().includes('google')) consoleErrors.push(`HTTP ${r.status()}: ${r.url()}`) })

const shot = async (name) => page.screenshot({ path: `/tmp/moon-shots/${name}.png`, fullPage: false })
const text = async () => page.evaluate(() => document.body.innerText)

// Desktop dashboard
await page.setViewport({ width: 1280, height: 860 })
await page.goto(BASE + '/#/', { waitUntil: 'networkidle2' })
await page.waitForSelector('text=Midnight Signals')
let t = await text()
check('Dashboard countdown hero shows next release', /NEXT RELEASE[\s\S]*Midnight Signals/.test(t))
check('Stats render', /ACTIVE PROJECTS/.test(t) && /AVG\. READINESS/.test(t) && /71%/.test(t.replace(/%/g, '%')))
const ambientCount = await page.$$eval('.studio-ambient-blob', (els) => els.length).catch(() => 0)
check('Studio ambient background layers present', ambientCount >= 2, `blobs=${ambientCount}`)
await shot('01-dashboard-desktop')

// Library + filter
await page.goto(BASE + '/#/library', { waitUntil: 'networkidle2' })
await page.waitForSelector('a[href="#/release/midnight-signals"]')
const cards = await page.$$eval('a[href^="#/release/"]', (els) => els.length)
check('Library shows 6 seeded releases', cards === 6, `cards=${cards}`)
const cardIns = await page.$$eval('li.card-in', (els) => els.length)
check('Library cards have entrance animation class', cardIns === 6, `card-in=${cardIns}`)
const cardHeights = await page.$$eval('a[href^="#/release/"]', (els) => els.map((e) => Math.round(e.getBoundingClientRect().height)))
check('All library cards equal height', Math.max(...cardHeights) - Math.min(...cardHeights) <= 1, cardHeights.join(','))
await page.click('::-p-text(Film)')
await new Promise((r) => setTimeout(r, 300))
const filmCards = await page.$$eval('a[href^="#/release/"]', (els) => els.length)
check('Film filter -> 3 cards', filmCards === 3, `cards=${filmCards}`)
await page.click('::-p-text(All)')
await page.type('#lib-search', 'zzzz-nothing')
await new Promise((r) => setTimeout(r, 300))
t = await text()
check('Empty state on no search results', /No releases match/.test(t))
await page.click('::-p-text(Clear filters)')
await shot('02-library-desktop')

// Workspace: stage + checklist + persistence
await page.goto(BASE + '/#/release/midnight-signals', { waitUntil: 'networkidle2' })
await page.waitForSelector('text=Production stage')
await page.click('button[aria-label="Set stage to Recording"]')
await new Promise((r) => setTimeout(r, 300))
let stored = await page.evaluate(() => JSON.parse(localStorage.getItem('moonroom-releases-v1') || '[]'))
check('Stage change persisted to localStorage', stored.find((r) => r.id === 'midnight-signals')?.stage === 'Recording')
t = await text()
check('Readiness was 75% before credits tick', /75% ready/.test(t))
const boxes = await page.$$('input[type=checkbox]')
await boxes[2].click() // credits
await new Promise((r) => setTimeout(r, 300))
t = await text()
check('Checklist tick -> readiness 100% + all-ready message', /100% ready/.test(t) && /good to ship/.test(t))
await page.reload({ waitUntil: 'networkidle2' })
t = await text()
check('Reload keeps edits (persistence)', /100% ready/.test(t))
await shot('03-workspace-desktop')

// Public music page
await page.goto(BASE + '/#/r/midnight-signals', { waitUntil: 'networkidle2' })
await page.waitForSelector('audio')
const chromeHidden = await page.evaluate(() => ({
  aside: !!document.querySelector('aside'),
  mobileNav: !!document.querySelector('nav[aria-label="Studio sections mobile"]'),
  studioLink: !!Array.from(document.querySelectorAll('a')).find((a) => a.textContent?.includes('Studio')),
}))
check('Public page hides studio chrome, keeps Studio link', !chromeHidden.aside && !chromeHidden.mobileNav && chromeHidden.studioLink, JSON.stringify(chromeHidden))
const customPlayer = await page.$('button[aria-label^="Play preview"]')
check('Custom player play button exists', !!customPlayer)
if (customPlayer) await customPlayer.click()
await new Promise((r) => setTimeout(r, 1200))
const played = await page.evaluate(async () => {
  const a = document.querySelector('audio')
  return !!a && !a.paused && a.currentTime > 0
})
check('Custom player actually plays (currentTime>0, not paused)', played)
const linksText = await text()
check('Listen on heading + Spotify link, no duplicate audio preview link', /Listen on/.test(linksText) && /Spotify/.test(linksText) && !/Audio preview \(60s\)/.test(linksText))
const eqState = await page.$eval('.eq-bar', (el) => getComputedStyle(el).animationPlayState).catch(() => 'missing')
check('Player EQ bars animate while playing', eqState === 'running', eqState)
const vinyl = await page.$('.moonroom-vinyl')
const vinylState = vinyl ? await vinyl.evaluate((el) => getComputedStyle(el).animationPlayState) : 'missing'
check('Vinyl disc spins while music plays', vinylState === 'running', vinylState)
const stars = await page.$('.moonroom-stars')
check('Living starfield layer present', !!stars)
await shot('04-public-music-desktop')

// Public film page
await page.goto(BASE + '/#/r/after-the-rain', { waitUntil: 'networkidle2' })
await page.waitForSelector('iframe[title*="Trailer"]', { timeout: 15000 }).catch(() => {})
const iframeSrc = await page.$eval('iframe', (el) => el.src).catch(() => '')
check('Film trailer iframe embed present (youtube-nocookie)', iframeSrc.includes('youtube-nocookie.com/embed/HOfdboHvshg'), iframeSrc)
await shot('05-public-film-desktop')

// Missing release
await page.goto(BASE + '/#/r/does-not-exist', { waitUntil: 'networkidle2' })
t = await text()
check('Public not-found state', /isn’t here/.test(t))

// Create + delete flow
await page.goto(BASE + '/#/new', { waitUntil: 'networkidle2' })
await page.type('#f-title', 'Verify Test Song')
await page.focus('#f-date')
await page.keyboard.type('03082027')
await page.type('#link-label-0', 'Spotify')
await page.type('#link-url-0', 'https://open.spotify.com/search/Verify%20Test%20Song')
await page.click('button[type=submit]')
await new Promise((r) => setTimeout(r, 600))
t = await text()
check('Create flow lands on workspace', /Verify Test Song/.test(t))
const magicHref = await page.$eval('a[href^="#/r/verify-test-song"]', (el) => el.getAttribute('href')).catch(() => '')
check('Magic share href carries encoded data', magicHref.includes('?d='), magicHref.slice(0, 44) + '…')
const magicCtx = await browser.createBrowserContext()
const magicPage = await magicCtx.newPage()
await magicPage.goto(BASE + '/' + magicHref, { waitUntil: 'domcontentloaded' })
await magicPage.waitForSelector('text=Verify Test Song', { timeout: 15000 }).catch(() => {})
const magicText = await magicPage.evaluate(() => document.body.innerText)
check('Magic link opens user release in FRESH context (no localStorage)', /Verify Test Song/.test(magicText) && /Listen on/.test(magicText) && /Spotify/.test(magicText))
await magicCtx.close()
await page.goto(BASE + '/#/r/nope-not-real?d=garbage!!!not-base64', { waitUntil: 'networkidle2' })
t = await text()
check('Malformed share data does not crash (not-found)', /isn’t here/.test(t))
await page.goto(BASE + '/#/r/verify-test-song', { waitUntil: 'networkidle2' })
t = await text()
check('New release public page shows its Listen on link', /Listen on/.test(t) && /Spotify/.test(t))
await page.goto(BASE + '/#/release/verify-test-song', { waitUntil: 'networkidle2' })
await page.waitForSelector('text=Delete Verify Test Song…')
await page.click('::-p-text(Delete Verify Test Song…)')
await page.waitForSelector('text=Delete “Verify Test Song”?')
await shot('06-delete-confirm')
await page.click('::-p-text(Yes, delete)')
await new Promise((r) => setTimeout(r, 600))
t = await text()
const remainingCards = await page.$$eval('a[href^="#/release/"]', (els) => els.length)
const testLinkGone = await page.$('a[href="#/release/verify-test-song"]')
check('Delete removes release -> library', /Release Library/.test(t) && remainingCards === 6 && !testLinkGone, `cards=${remainingCards}`)

// Reset edits to seed for later screenshots
await page.evaluate(() => localStorage.removeItem('moonroom-releases-v1'))

// Tablet + mobile
await page.setViewport({ width: 768, height: 1024 })
await page.goto(BASE + '/#/', { waitUntil: 'networkidle2' })
await page.waitForSelector('text=Midnight Signals')
await shot('07-dashboard-tablet')
await page.goto(BASE + '/#/library', { waitUntil: 'networkidle2' })
await shot('08-library-tablet')

await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true })
await page.goto(BASE + '/#/', { waitUntil: 'networkidle2' })
await page.waitForSelector('text=Midnight Signals')
await shot('09-dashboard-mobile')
await page.goto(BASE + '/#/library', { waitUntil: 'networkidle2' })
await new Promise((r) => setTimeout(r, 400))
await shot('10-library-mobile')
await page.goto(BASE + '/#/release/midnight-signals', { waitUntil: 'networkidle2' })
await page.waitForSelector('text=Production stage')
const stepperOverflow = await page.evaluate(() => {
  const ol = document.querySelector('ol[aria-label^="Production stages"]')
  return ol ? getComputedStyle(ol).overflowX : 'none'
})
check('Stage stepper scrolls horizontally on mobile', stepperOverflow === 'auto', stepperOverflow)
await shot('11-workspace-mobile')
await page.goto(BASE + '/#/r/after-the-rain', { waitUntil: 'networkidle2' })
await new Promise((r) => setTimeout(r, 800))
await shot('12-public-film-mobile')

// Fresh browser context (no localStorage) public seeded page
const ctx = await browser.createBrowserContext()
const fresh = await ctx.newPage()
await fresh.goto(BASE + '/#/r/salt-and-smoke', { waitUntil: 'networkidle2' })
const freshText = await fresh.evaluate(() => document.body.innerText)
const freshLS = await fresh.evaluate(() => localStorage.getItem('moonroom-releases-v1'))
check('Fresh-context public seeded page works without localStorage', /Salt and Smoke/.test(freshText) && freshLS === null)
await fresh.close()

await browser.close()
console.log(results.join('\n'))
const relevant = consoleErrors.filter((e) => !/favicon|fonts\.googleapis|fonts\.gstatic/.test(e))
console.log('\nCONSOLE ERRORS (filtered):', relevant.length ? relevant.join('\n') : 'none')
const failed = results.filter((r) => r.startsWith('FAIL')).length
console.log(`\nTOTAL: ${results.length} checks, ${failed} failed`)
process.exit(failed || relevant.length ? 1 : 0)
