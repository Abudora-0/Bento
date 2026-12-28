import { unauthorized, userFromBearer } from "~/lib/auth"
import { corsJson, corsPreflight, guarded } from "~/lib/cors"
import { listFolders } from "~/lib/db/folders"

export const runtime = "nodejs"

export function OPTIONS(request: Request) {
  return corsPreflight(request)
}

/** Feeds the popup's folder picker. The extension only reads folders, it does not manage them. */
export const GET = guarded(async (request: Request) => {
  const user = await userFromBearer(request)
  if (!user) return unauthorized(request)

  return corsJson(request, { folders: await listFolders(user.id) })
})
