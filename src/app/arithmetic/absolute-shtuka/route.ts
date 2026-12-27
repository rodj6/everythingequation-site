/**
 * The Absolute Shtuka, served exactly as it was built.
 *
 * The exhibition is one self-contained document with its own fonts, images and mathematics. It is sent
 * byte for byte, with a policy written for this address alone: only its own scripts, by hash, and no
 * network access of any kind. Its embedded fonts are the one thing the site-wide policy would refuse.
 * scripts/security-headers.mjs leaves this exact path to the policy below, as for the streamed readers.
 */
import fs from "node:fs"
import path from "node:path"
import { Readable } from "node:stream"
import edition from "@content/exhibitions/absolute-shtuka/edition.json"
import { site } from "@/config/site"
import { browserHeaders } from "../../../../scripts/security-policy.mjs"

export const dynamic = "force-dynamic"
export const runtime = "nodejs"

const file = path.join(process.cwd(), "content/exhibitions/absolute-shtuka/index.html")
const policy = [
  "default-src 'none'",
  "script-src " + edition.scripts.join(" "),
  "script-src-attr 'none'",
  "style-src 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src data:",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'",
].join("; ")
const etag = '"' + edition.sha256 + '"'

function headers() {
  const all = new Headers(browserHeaders().map(h => [h.key, h.value] as [string, string]))
  all.set("Content-Security-Policy", policy)
  all.set("Content-Type", "text/html; charset=utf-8")
  all.set("Cache-Control", "public, max-age=0, s-maxage=86400, stale-while-revalidate=3600")
  all.set("ETag", etag)
  all.set("Link", "<" + new URL("/arithmetic/absolute-shtuka", site.url).href + '>; rel="canonical"')
  return all
}

export async function GET(request: Request): Promise<Response> {
  if (request.headers.get("if-none-match")?.split(",").some(tag => tag.trim().replace(/^W\//, "") === etag)) return new Response(null, { status: 304, headers: headers() })
  await fs.promises.access(file)
  return new Response(Readable.toWeb(fs.createReadStream(file)) as ReadableStream<Uint8Array>, { headers: headers() })
}
