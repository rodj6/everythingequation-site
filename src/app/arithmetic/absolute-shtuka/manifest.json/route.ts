import { shtukaManifest } from "@/lib/absolute-shtuka"

export const dynamic = "force-static"

export function GET() {
  return Response.json(shtukaManifest())
}
