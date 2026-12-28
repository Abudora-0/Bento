/**
 * Compartment sizing for the tray.
 *
 * A real bento box is not a uniform card grid, it is a handful of differently
 * sized wells that tile together. The grid is 6 columns wide on a large screen
 * and packs densely, so a repeating cycle of spans gives an arrangement that
 * looks arranged by hand without ever leaving a ragged hole.
 *
 * Every frame is mostly a screenshot, so row height follows the grid's width
 * and the automatic cycles only use shapes that come out close to 16:10. A
 * shallow or a narrow frame shows a strip of a page rather than the page.
 *
 * Two things can override the cycle: a layout preset picks a different cycle,
 * and a frame can carry a shape somebody set on it deliberately.
 */

import type { Shape } from "~/types/db"

export type Span = {
  /** Tailwind classes for column and row spans across the breakpoints. */
  className: string
  /** Cells with the vertical room for a bigger title and a note preview. */
  tall: boolean
  /** Cells wide enough to carry a note preview. */
  wide: boolean
}

/*
 * The four sizes a frame can be set to by hand.
 *
 * A fixed vocabulary rather than free width and height, because these are the
 * shapes the cycles are already built from, so a hand set frame tiles with the
 * automatic ones instead of tearing a hole in the row.
 */
export const SHAPE_SPANS: Record<Shape, Span> = {
  small: { className: "col-span-2 row-span-1", tall: false, wide: false },
  wide: { className: "col-span-2 row-span-1 md:col-span-4", tall: false, wide: true },
  tall: { className: "col-span-2 row-span-1 md:row-span-2", tall: true, wide: false },
  big: { className: "col-span-2 row-span-1 md:col-span-4 md:row-span-2", tall: true, wide: true }
}

export const SHAPE_LABELS: Record<Shape, string> = {
  small: "Small",
  wide: "Wide",
  tall: "Tall",
  big: "Big"
}

const { small, big } = SHAPE_SPANS

/**
 * Contact sheet, the default.
 *
 * On the 6 column track: a big frame with two small ones stacked beside it, a
 * row of three, then the same again mirrored.
 */
const CONTACT: Span[] = [big, small, small, small, small, small, small, big, small]

/** Every frame the same size. The plainest reading of a roll. */
const UNIFORM: Span[] = [small]

/** One big well then five small, for a sheet with a few pictures worth seeing. */
const FEATURE: Span[] = [big, small, small, small, small, small]

/** Same frames on a finer track, so far more of the roll is on screen at once. */
const COMPACT: Span[] = [small]

export type LayoutKey = "contact" | "uniform" | "feature" | "compact"

type Layout = { key: LayoutKey; label: string; cycle: Span[] }

export const LAYOUTS: Layout[] = [
  { key: "contact", label: "Contact sheet", cycle: CONTACT },
  { key: "uniform", label: "Uniform", cycle: UNIFORM },
  { key: "feature", label: "One large", cycle: FEATURE },
  { key: "compact", label: "Compact", cycle: COMPACT }
]

const DEFAULT_LAYOUT = LAYOUTS[0]

export function parseLayout(value: string | undefined): LayoutKey {
  return LAYOUTS.some((layout) => layout.key === value) ? (value as LayoutKey) : DEFAULT_LAYOUT.key
}

function cycleFor(layout: LayoutKey): Span[] {
  return (LAYOUTS.find((entry) => entry.key === layout) ?? DEFAULT_LAYOUT).cycle
}

/**
 * The size a frame is drawn at.
 *
 * A shape somebody set by hand wins. Otherwise the layout's cycle decides,
 * keyed on position within the page, which is why every cycle length has to
 * divide the page size. See the test.
 */
export function compartmentFor(
  index: number,
  shape: Shape | null = null,
  layout: LayoutKey = "contact"
): Span {
  if (shape) return SHAPE_SPANS[shape]

  const cycle = cycleFor(layout)
  return cycle[index % cycle.length]
}

/** The default cycle on its own, for the skeleton, which knows neither. */
export function compartment(index: number): Span {
  return compartmentFor(index)
}

/*
 * Row heights are written against the width of the grid's container (cqw), so
 * whatever wraps the grid needs `@container`. Each one is the height that
 * leaves a one row picture at about 16:10 once the caption and padding are in.
 */
const STANDARD_TRACKS =
  "grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4 " +
  "auto-rows-[calc(62.5cqw+3rem)] md:auto-rows-[calc((100cqw-3rem)*0.3125+2.75rem)] " +
  "lg:auto-rows-[calc((100cqw-5rem)*0.2083+2.75rem)]"

const COMPACT_TRACKS =
  "grid grid-cols-2 md:grid-cols-6 lg:grid-cols-8 gap-3 md:gap-4 " +
  "auto-rows-[calc(62.5cqw+3rem)] md:auto-rows-[calc((100cqw-5rem)*0.2083+2.75rem)] " +
  "lg:auto-rows-[calc((100cqw-7rem)*0.1563+2.75rem)]"

/**
 * Grid container classes, shared by the tray and its skeleton state.
 *
 * `dense` is what lets a later small cell backfill the hole a taller earlier
 * one left, which is what keeps an automatic cycle from going ragged. It is
 * exactly wrong for an arrangement somebody made by hand: with it on, the
 * browser is free to move a frame somewhere other than where it was dropped,
 * so what you saved is not what you see.
 */
export function trayGrid(arrangeable: boolean, layout: LayoutKey = "contact"): string {
  const tracks = layout === "compact" ? COMPACT_TRACKS : STANDARD_TRACKS
  return arrangeable ? tracks : `${tracks} [grid-auto-flow:row_dense]`
}
