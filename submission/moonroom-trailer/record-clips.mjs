import { chromium } from 'playwright-core'
import fs from 'node:fs'

const BASE = 'http://localhost:4173'
const OUT = 'assets/clips-raw'
fs.mkdirSync(OUT, { recursive: true })
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const wait = (ms) => new Promise((r) => setTimeout(r, ms))

async function record(name, fn) {
  const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--autoplay-policy=no-user-gesture-required'] })
  const ctx = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    recordVideo: { dir: OUT, size: { width: 1920, height: 1080 } },
  })
  const page = await ctx.newPage()
  await fn(page)
  const video = page.video()
  await ctx.close()
  const path = await video.path()
  const dest = `${OUT}/${name}.webm`
  fs.renameSync(path, dest)
  await browser.close()
  console.log('recorded', dest)
}

// 1) Dashboard countdown ticking (~5s of footage -> trim 4s in ffmpeg)
await record('dashboard', async (page) => {
  await page.goto(BASE + '/#/', { waitUntil: 'domcontentloaded' })
  await page.getByText('Midnight Signals').first().waitFor()
  await wait(600)
  await page.mouse.move(960, 470, { steps: 20 })
  await wait(1800)
  await page.mouse.move(960, 640, { steps: 20 })
  await wait(1800)
})

// 2) Workspace: tick Credits checkbox, readiness 75% -> 100% (~5s)
await record('workspace', async (page) => {
  await page.goto(BASE + '/#/release/midnight-signals', { waitUntil: 'domcontentloaded' })
  await page.getByText('Release assets').waitFor()
  await wait(900)
  const box = page.getByLabel('Credits complete')
  await box.scrollIntoViewIfNeeded()
  await wait(400)
  const bb = await box.boundingBox()
  await page.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2, { steps: 18 })
  await wait(500)
  await box.click()
  await wait(1600)
})

// 3) Public page: play player, seek moves, then scroll to Credits/Listen on (~8s)
await record('public', async (page) => {
  await page.goto(BASE + '/#/r/midnight-signals', { waitUntil: 'domcontentloaded' })
  await page.locator('button[aria-label^="Play preview"]').waitFor()
  await wait(700)
  const play = page.locator('button[aria-label^="Play preview"]')
  const bb = await play.boundingBox()
  await page.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2, { steps: 18 })
  await wait(400)
  await play.click()
  await wait(2200)
  await page.mouse.wheel(0, 900)
  await wait(1600)
})
console.log('all clips recorded')
