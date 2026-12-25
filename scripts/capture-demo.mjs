import puppeteer from 'puppeteer-core'
const BASE = 'http://localhost:4173'
const OUT = 'submission/shots'
const browser = await puppeteer.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: 'new',
  args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'],
})
const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 900 })

await page.goto(BASE + '/#/', { waitUntil: 'domcontentloaded' })
await page.waitForSelector('text=Midnight Signals')
await new Promise((r) => setTimeout(r, 900))
await page.screenshot({ path: `${OUT}/01-dashboard.png` })

await page.goto(BASE + '/#/library', { waitUntil: 'domcontentloaded' })
await page.waitForSelector('a[href="#/release/midnight-signals"]')
await new Promise((r) => setTimeout(r, 900))
const box = await page.$eval('a[href="#/release/midnight-signals"]', (e) => { const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 3 } })
await page.mouse.move(box.x, box.y, { steps: 12 })
await new Promise((r) => setTimeout(r, 500))
await page.screenshot({ path: `${OUT}/02-library.png` })

await page.goto(BASE + '/#/release/midnight-signals', { waitUntil: 'domcontentloaded' })
await page.waitForSelector('text=Production stage')
await new Promise((r) => setTimeout(r, 700))
await page.screenshot({ path: `${OUT}/03-workspace.png` })

// Create a demo release for the magic-link clip
await page.goto(BASE + '/#/new', { waitUntil: 'domcontentloaded' })
await page.waitForSelector('#f-title')
await page.type('#f-title', 'Chandni Raat (Demo)')
await page.focus('#f-date'); await page.keyboard.type('02142027')
await page.type('#f-artist', 'Demo Artist')
await page.type('#f-desc', 'A demo release created live in this recording to prove the share link works anywhere.')
await page.type('#f-media', '/media/track-2.mp3')
await page.type('#link-label-0', 'Spotify')
await page.type('#link-url-0', 'https://open.spotify.com/search/Chandni%20Raat')
await page.click('button[type=submit]')
await new Promise((r) => setTimeout(r, 800))
const magicHref = await page.$eval('a[href^="#/r/chandni-raat-demo"]', (el) => el.getAttribute('href'))
console.log('magic href prefix:', magicHref.slice(0, 60))

// Public music page with player playing (vinyl spin + EQ)
await page.goto(BASE + '/#/r/midnight-signals', { waitUntil: 'domcontentloaded' })
await page.waitForSelector('button[aria-label^="Play preview"]')
await page.click('button[aria-label^="Play preview"]')
await new Promise((r) => setTimeout(r, 1400))
await page.screenshot({ path: `${OUT}/04-public-music.png` })

// Fresh context: magic link opens where no localStorage exists
const ctx = await browser.createBrowserContext()
const fresh = await ctx.newPage()
await fresh.setViewport({ width: 1440, height: 900 })
await fresh.goto(BASE + '/' + magicHref, { waitUntil: 'domcontentloaded' })
await fresh.waitForSelector('text=Chandni Raat (Demo)', { timeout: 15000 })
await new Promise((r) => setTimeout(r, 600))
await fresh.screenshot({ path: `${OUT}/05-magic-link-fresh.png` })
await ctx.close()

// Mobile public page
await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true })
await page.goto(BASE + '/#/r/midnight-signals', { waitUntil: 'domcontentloaded' })
await new Promise((r) => setTimeout(r, 900))
await page.screenshot({ path: `${OUT}/06-mobile-public.png` })

await browser.close()
console.log('shots done')
