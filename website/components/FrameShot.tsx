"use client"

import { useState } from "react"

/**
 * The picture in a frame.
 *
 * Shared by the sheet, the landing page hero and the lock screen, so all three
 * read as the same object. It is shown as taken: nothing is laid over it and
 * nothing dims it, captions sit underneath.
 */
export function FrameShot({
  src,
  faviconUrl = null,
  host = "",
  className = ""
}: {
  /** The capture, or null for a frame nothing has been exposed onto yet. */
  src: string | null
  /** Stands in for a missing capture. */
  faviconUrl?: string | null
  /** Last resort behind the favicon: the host's first letter. */
  host?: string
  /** Sizing only, the frame decides how much room the picture gets. */
  className?: string
}) {
  // Stored pictures can be hotlinked from other sites, so any of them can die.
  const [dead, setDead] = useState<string[]>([])
  const markDead = (url: string) => setDead((was) => (was.includes(url) ? was : [...was, url]))

  // An image that failed before hydration never fires onError.
  const checkLoaded = (url: string) => (img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalWidth === 0) markDead(url)
  }

  const shot = src && !dead.includes(src) ? src : null
  const icon = faviconUrl && !dead.includes(faviconUrl) ? faviconUrl : null
  const letter = host.replace(/^www\./, "").charAt(0).toUpperCase()

  return (
    <div className={`frame-shot${shot ? "" : " frame-shot-unexposed"} ${className}`} aria-hidden>
      {shot ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={shot}
          ref={checkLoaded(shot)}
          src={shot}
          alt=""
          loading="lazy"
          draggable={false}
          onError={() => markDead(shot)}
        />
      ) : icon ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={icon}
          ref={checkLoaded(icon)}
          src={icon}
          alt=""
          loading="lazy"
          draggable={false}
          className="frame-mark"
          onError={() => markDead(icon)}
        />
      ) : letter ? (
        <span className="frame-shot-letter">{letter}</span>
      ) : null}
    </div>
  )
}
