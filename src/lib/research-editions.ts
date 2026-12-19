import fs from "node:fs"
import zlib from "node:zlib"
import catalog from "@content/research-editions/catalog.json"

export type Chapter = {
  slug: string
  title: string
  firstPage: number
  lastPage: number
  number?: string
  partGroup?: string
  pageStart?: number
  pageEnd?: number
  sourceFile?: string
  compiled?: boolean
  htmlGzBytes?: number
  txtGzBytes?: number
}

export const researchEditions = catalog.map(p => ({
  ...p,
  route: '/research/' + p.id,
  chapters: JSON.parse(fs.readFileSync('content/research-editions/' + p.id + '/chapters.json', 'utf8')) as Chapter[],
}))

export function readChapter(id: string, slug: string) {
  const p = researchEditions.find(p => p.id === id)
  if (!p?.chapters.some(c => c.slug === slug)) throw Error("Unknown chapter")
  const htmlPath = 'content/research-editions/' + id + '/' + slug + '.html'
  if (fs.existsSync(htmlPath)) return fs.readFileSync(htmlPath, 'utf8')
  const gzPath = htmlPath + '.gz'
  if (fs.existsSync(gzPath)) return zlib.gunzipSync(fs.readFileSync(gzPath)).toString('utf8')
  throw Error("Chapter HTML not compiled: " + id + "/" + slug)
}
