/** Chrome will not let an extension screenshot its own pages or the store. */
export function isCapturable(url: string | undefined): url is string {
  if (!url) return false
  return /^https?:\/\//i.test(url)
}

export type ActiveTab = {
  id: number
  windowId: number
  url: string
  title: string
  faviconUrl: string | null
}

export async function getActiveTab(): Promise<ActiveTab | null> {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })

  if (!tab || tab.id === undefined || !isCapturable(tab.url)) return null

  return {
    id: tab.id,
    windowId: tab.windowId,
    url: tab.url,
    title: (tab.title ?? "").trim(),
    faviconUrl: tab.favIconUrl ?? null
  }
}

/** Wide enough to stay sharp in the biggest frame on a high density screen. */
const TARGET_WIDTH = 1280
const CAPTURE_ATTEMPTS = 3

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))

/**
 * Jumps to the top for the shot, so the frame holds the page's headline rather
 * than whatever paragraph was being read. The page puts its own scroll back,
 * which still happens if the popup is closed halfway through.
 */
async function showTopOfPage(tabId: number): Promise<void> {
  try {
    const [injected] = await chrome.scripting.executeScript({
      target: { tabId },
      func: () => {
        const { scrollX, scrollY } = window
        if (scrollY === 0) return false

        window.scrollTo({ top: 0, left: scrollX, behavior: "instant" })
        setTimeout(() => window.scrollTo({ top: scrollY, left: scrollX, behavior: "instant" }), 1200)
        return true
      }
    })

    // Time for sticky headers and lazy images to settle at the top.
    if (injected?.result) await wait(350)
  } catch {
    // Some pages refuse scripts, the PDF viewer for one. Shoot what is there.
  }
}

/** Chrome allows two captures a second and refuses while a tab is being dragged. */
async function captureWithRetry(windowId: number): Promise<string | null> {
  for (let attempt = 1; attempt <= CAPTURE_ATTEMPTS; attempt++) {
    try {
      const dataUrl = await chrome.tabs.captureVisibleTab(windowId, { format: "jpeg", quality: 92 })
      if (dataUrl) return dataUrl
    } catch {
      // Tried again below. A page that is off limits fails every time.
    }

    if (attempt < CAPTURE_ATTEMPTS) await wait(300 * attempt)
  }

  return null
}

async function shrink(source: Blob): Promise<Blob> {
  const image = await createImageBitmap(source)

  const width = Math.min(TARGET_WIDTH, image.width)
  const height = Math.round(image.height * (width / image.width))

  const canvas = new OffscreenCanvas(width, height)
  const context = canvas.getContext("2d")
  if (!context) return source

  context.imageSmoothingQuality = "high"
  context.drawImage(image, 0, 0, width, height)
  image.close()

  return canvas.convertToBlob({ type: "image/jpeg", quality: 0.86 })
}

/** The top of the page in this tab, or null when it cannot be photographed. */
export async function grabScreenshot({ id, windowId }: ActiveTab): Promise<Blob | null> {
  try {
    await showTopOfPage(id)

    const dataUrl = await captureWithRetry(windowId)
    if (!dataUrl) return null

    // captureVisibleTab shoots whatever is in front, which may no longer be
    // the page being saved.
    const [front] = await chrome.tabs.query({ active: true, windowId })
    if (front?.id !== id) return null

    const full = await (await fetch(dataUrl)).blob()

    // An oversized picture is still better than none.
    return await shrink(full).catch(() => full)
  } catch {
    return null
  }
}

const LAST_FOLDER_KEY = "bento.lastFolderId"

/**
 * The popup reopens empty every time, so the folder you are currently filing
 * into has to live somewhere. The keyboard shortcut reads the same value, which
 * keeps the two capture paths landing in the same place.
 */
export async function rememberFolder(id: string | null): Promise<void> {
  if (id) await chrome.storage.local.set({ [LAST_FOLDER_KEY]: id })
  else await chrome.storage.local.remove(LAST_FOLDER_KEY)
}

export async function lastFolder(): Promise<string | null> {
  const result = await chrome.storage.local.get(LAST_FOLDER_KEY)
  return (result[LAST_FOLDER_KEY] as string | undefined) ?? null
}

export function hostnameOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "")
  } catch {
    return url
  }
}
