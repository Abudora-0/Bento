import type { Config } from "./config"
import type { Bookmark, Folder } from "./types"

const TIMEOUT_MS = 15_000
const UPLOAD_TIMEOUT_MS = 30_000

/** A fetch that gives up, and answers null rather than throwing when the site cannot be reached. */
async function request(
  config: Config,
  path: string,
  init: RequestInit = {},
  timeout = TIMEOUT_MS
): Promise<Response | null> {
  try {
    return await fetch(`${config.siteUrl}${path}`, {
      ...init,
      headers: { ...(init.headers ?? {}), authorization: `Bearer ${config.token}` },
      signal: AbortSignal.timeout(timeout)
    })
  } catch {
    return null
  }
}

async function readJson<T>(response: Response | null): Promise<T | null> {
  if (!response?.ok) return null
  return (await response.json().catch(() => null)) as T | null
}

export async function listFolders(config: Config): Promise<Folder[]> {
  const data = await readJson<{ folders: Folder[] }>(await request(config, "/api/folders"))
  return data?.folders ?? []
}

export async function recentCaptures(config: Config, limit: number): Promise<{ bookmarks: Bookmark[]; total: number }> {
  const data = await readJson<{ bookmarks: Bookmark[]; total: number }>(
    await request(config, `/api/bookmarks?limit=${limit}`)
  )
  return data?.bookmarks ? data : { bookmarks: [], total: 0 }
}

export async function setStarred(config: Config, id: string, starred: boolean): Promise<boolean> {
  const response = await request(config, `/api/bookmarks/${id}`, {
    method: "PATCH",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ starred })
  })

  return response?.ok ?? false
}

export type CaptureInput = {
  url: string
  title: string
  faviconUrl: string | null
  /** Raw, comma separated. The server owns tag normalisation, there is one implementation of it. */
  tags: string
  notes: string
  screenshot: Blob | null
  folderId: string | null
}

export type CaptureResult =
  | {
      ok: true
      bookmark: Bookmark
      updated: boolean
      folderWasStale: boolean
      /** Why the frame was saved without its picture, when it was. */
      warning: string | null
    }
  | { ok: false; error: string }

type CaptureResponse = {
  bookmark?: Bookmark
  updated: boolean
  folderWasStale: boolean
  screenshotError?: string | null
}

/**
 * Saves the tab. Re-capturing a page you already have merges into the existing
 * row rather than making a second copy of it, so tags and notes survive, and
 * that is also what makes it safe to send twice.
 */
export async function saveCapture(config: Config, input: CaptureInput): Promise<CaptureResult> {
  const form = new FormData()
  form.set("url", input.url)
  form.set("title", input.title)
  if (input.faviconUrl) form.set("faviconUrl", input.faviconUrl)
  form.set("tags", input.tags)
  form.set("notes", input.notes)
  if (input.folderId) form.set("folderId", input.folderId)
  if (input.screenshot) form.set("screenshot", input.screenshot, "screenshot.jpg")

  const send = () => request(config, "/api/capture", { method: "POST", body: form }, UPLOAD_TIMEOUT_MS)

  let response = await send()

  // One retry for a dropped connection or a host that is still waking up.
  if (!response || [502, 503, 504].includes(response.status)) {
    await new Promise((done) => setTimeout(done, 800))
    response = await send()
  }

  if (!response) return { ok: false, error: "Could not reach the site. Check the connection in settings." }

  const data = (await response.json().catch(() => null)) as (CaptureResponse & { error?: string }) | null

  if (!response.ok) return { ok: false, error: data?.error ?? `The site responded with ${response.status}.` }
  if (!data?.bookmark) return { ok: false, error: "That address did not answer like a Bento site." }

  return {
    ok: true,
    bookmark: data.bookmark,
    updated: data.updated,
    folderWasStale: data.folderWasStale,
    warning: input.screenshot ? (data.screenshotError ?? null) : "Chrome would not photograph this page."
  }
}
