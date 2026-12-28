/**
 * For server action calls made from the browser. They reject when the network
 * drops, and an unhandled rejection in a transition is the whole error page.
 */
export function settle<T>(action: Promise<T>): Promise<T | { ok: false; error: string }> {
  return action.catch(() => ({ ok: false as const, error: "Could not reach the site. Try again." }))
}
