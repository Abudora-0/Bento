/**
 * Captures the pictures the landing page and the lock screen print.
 *
 * Both surfaces show a contact sheet before you have signed in, so neither can
 * use your own captures. They used to show empty frames instead, which is a
 * strange thing for a product whose whole premise is that a saved page has a
 * picture. These are genuine captures of real pages, each cropped to the part
 * that identifies it: the headline and what sits around it.
 *
 * Committed rather than generated at build time, because the landing page is
 * prerendered static and has to work with no browser anywhere near it.
 *
 * Needs a Chromium on the machine. Set EDGE_PATH to point at one, or let it
 * find the usual install. Run it from website/:
 *
 *   node scripts/capture-sheet.mjs
 */
import { existsSync, mkdirSync } from "node:fs"
import { resolve } from "node:path"

import puppeteer from "puppeteer-core"

const OUT = resolve(process.cwd(), "public/sheet")

/*
 * A narrow desktop layout, so headlines stay large once the picture is shrunk
 * into a frame, and a 16:10 clip to match the box PrintFrame draws.
 *
 * The clip is 1000 css pixels wide and comes out 800x500, which is still sharp
 * on a retina screen in a frame about 300px across.
 */
const VIEWPORT = { width: 1000, height: 800, deviceScaleFactor: 0.8 }
const CLIP = { width: 1000, height: 625 }
const QUALITY = 80

// Where the middle of the headline lands, as a share of the clip height.
const HEADLINE_AT = 0.45

/*
 * Picked for having a real hero: a headline somebody can read at frame size.
 * A few obvious choices answer with a bot check instead of a page (npmjs.com,
 * producthunt.com, canva.com, unsplash.com).
 */
const PAGES = [
  { slug: "jest", url: "https://jestjs.io/", top: true },
  { slug: "vue", url: "https://vuejs.org/" },
  { slug: "eslint", url: "https://eslint.org/" },
  { slug: "svelte", url: "https://svelte.dev/" },
  { slug: "rust", url: "https://www.rust-lang.org/", top: true },
  { slug: "go", url: "https://go.dev/" },
  { slug: "typescript", url: "https://www.typescriptlang.org/" },
  { slug: "postgresql", url: "https://www.postgresql.org/" }
]

const CANDIDATES = [
  process.env.EDGE_PATH,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/microsoft-edge",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium"
].filter(Boolean)

const executablePath = CANDIDATES.find((path) => existsSync(path))

if (!executablePath) {
  console.error("No Chromium found. Set EDGE_PATH to one and run this again.")
  process.exit(1)
}

mkdirSync(OUT, { recursive: true })

const browser = await puppeteer.launch({
  executablePath,
  headless: "new",
  args: ["--hide-scrollbars", "--force-color-profile=srgb"]
})

let taken = 0

for (const page of PAGES) {
  const tab = await browser.newPage()
  await tab.setViewport(VIEWPORT)
  // A handful of these sites are light by default only when the OS asks for
  // it. Without this the capture machine's own dark mode would decide.
  await tab.emulateMediaFeatures([
    { name: "prefers-color-scheme", value: "light" },
    // Stops heroes being photographed halfway through fading in.
    { name: "prefers-reduced-motion", value: "reduce" }
  ])

  try {
    await tab.goto(page.url, { waitUntil: "networkidle2", timeout: 45000 })
    // Long enough for a hero animation to settle, short enough to stay quick.
    await new Promise((done) => setTimeout(done, 1200))

    // Banners and cookie bars float over the page, and are not the page.
    await tab.evaluate(() => {
      for (const el of document.querySelectorAll("body *")) {
        const { position } = getComputedStyle(el)
        if ((position === "fixed" || position === "sticky") && el.getBoundingClientRect().top > 100) {
          el.style.display = "none"
        }
      }
    })

    // The first headline big enough to be one, ignoring hidden ones.
    const headline = await tab.evaluate(() => {
      const found = [...document.querySelectorAll("h1, h2")].find((el) => {
        const box = el.getBoundingClientRect()
        return box.width > 200 && box.height > 30 && getComputedStyle(el).visibility !== "hidden"
      })
      if (!found) return 0

      const box = found.getBoundingClientRect()
      return box.top + box.height / 2 + window.scrollY
    })

    // Near the top this clamps to 0, which keeps the logo and nav in the shot.
    const y = page.top ? 0 : Math.max(0, Math.round(headline - CLIP.height * HEADLINE_AT))

    await tab.screenshot({
      path: resolve(OUT, `${page.slug}.jpg`),
      type: "jpeg",
      quality: QUALITY,
      clip: { x: 0, y, ...CLIP }
    })

    taken += 1
    console.log(`ok    ${page.slug}`)
  } catch (err) {
    console.log(`skip  ${page.slug}  ${err.message.slice(0, 70)}`)
  } finally {
    await tab.close()
  }
}

await browser.close()

/*
 * No manifest is written on purpose. The titles these pages carry are their
 * words, not ours, and a scraped one could carry a banned character in
 * without anyone choosing it. The host labels the components print are
 * written by hand next to the markup that uses them.
 */
console.log(`\n${taken} of ${PAGES.length} captured into public/sheet`)
