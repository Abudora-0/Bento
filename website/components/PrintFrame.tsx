import { FrameShot } from "./FrameShot"
import { GreaseCircle } from "./Wordmark"

/**
 * One frame on a decorative sheet, used by the landing page and the lock screen.
 *
 * The pictures in public/sheet are cropped to 16:10 around each page's hero by
 * scripts/capture-sheet.mjs, so the box here has the same shape and nothing is
 * cut off a second time.
 */
export function PrintFrame({
  no,
  slug,
  host,
  delay,
  marked = false
}: {
  no: number
  slug: string
  host: string
  delay: number
  marked?: boolean
}) {
  return (
    <div
      className="frame frame-print frame-hover"
      style={{ animation: `develop-in 700ms ${delay}ms backwards` }}
    >
      <FrameShot src={`/sheet/${slug}.jpg`} className="aspect-[16/10]" />

      <div className="mt-1.5 flex items-center gap-2">
        <span className="frame-no">{String(no).padStart(2, "0")}</span>
        <span className="frame-stamp truncate">{host}</span>
        {marked ? (
          <span className="-my-1 ml-auto h-5 w-5 shrink-0">
            <GreaseCircle marked draw />
          </span>
        ) : null}
      </div>
    </div>
  )
}
