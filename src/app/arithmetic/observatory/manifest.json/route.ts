import { observatoryManifest } from "@/lib/observatory"
import { site } from "@/config/site"
import { plates } from "../exhibits"

export const dynamic = "force-static"

export function GET() {
  const resource = observatoryManifest()
  return Response.json({
    ...resource,
    exhibits: plates.map(({ id, href, file, label, state, step, view, clock }) => ({
      id, label, instrument: resource.instruments[state.scene].id,
      url: new URL(href, site.url).href,
      image: new URL("/observatory/plates/" + file + ".png", site.url).href,
      state, step, view, clock,
    })),
  })
}
