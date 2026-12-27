import fs from 'node:fs'
import {createHash} from 'node:crypto'

/** Ship the whole reading text, including the book's back matter, at one
 * predictable address. Keep page references physical for PDF comparison. */
export function manuscript(id, chapters, markdown, files, ledger) {
  const p = JSON.parse(fs.readFileSync('content/research-editions/catalog.json', 'utf8')).find(x => x.id === id)
  if (!p || p.sha256 !== ledger.pdfSha256) throw Error('Check manuscript identity ' + id)
  const path = p.pdf.replace(/paper\.pdf$/, 'article.md')
  if (path === p.pdf) throw Error('Unexpected edition directory ' + id)
  const parts = ['# ' + p.title, p.author + (p.version ? ' · ' + p.version : ''), 'DOI [' + p.doi + '](https://doi.org/' + p.doi + ')']
  if (id === 'arithmetic-spectral-bridge' || id === 'heat-ratio-law') {
    parts.splice(1, 0, 'The Rodgers Programme in Reflective Mathematics · ' +
      (id === 'heat-ratio-law' ? 'Paper II · Revision 02 · Final Prepublication Revision' : 'Paper I'))
  }
  if (id !== 'reflective-mathematics') parts.push('https://www.everythingequation.com/')
  let part = ''
  for (const ch of chapters) {
    let prefix = ch.number ? ch.number + ' ' : ''
    if (id === 'reflective-mathematics') {
      if (ch.slug.startsWith('part-')) {
        part = 'Part ' + ch.number
        const i = chapters.indexOf(ch)
        const stop = chapters.findIndex((q, j) => j > i && q.slug.startsWith('part-'))
        const numbers = chapters.slice(i+1, stop < 0 ? undefined : stop).filter(q => q.slug.startsWith('chapter-'))
        prefix = part + ' · Chapters ' + numbers[0].number + '–' + numbers.at(-1).number + ' · '
      }
      if (ch.slug.startsWith('chapter-')) prefix = part + ' · Chapter ' + prefix
      if (ch.slug.startsWith('appendix-')) prefix = 'Technical Appendices · Appendix ' + prefix
    }
    const pages = ch.firstPage === ch.lastPage ? 'p. ' + ch.firstPage : 'pp. ' + ch.firstPage + '–' + ch.lastPage
    const url = '/research/' + id + '/' + ch.slug
    const body = markdown(ch.slug).trim()
    parts.push('## ' + prefix + ch.title, '[Web edition](' + url + ') · PDF ' + pages)
    if (body) parts.push(body)
    else if (!chapters.some(other => other.partGroup && other.partGroup === ch.partGroup && other.slug !== ch.slug)) throw Error('Empty unit ' + url)
    if (ch.slug === 'abstract' && ['arithmetic-spectral-bridge', 'heat-ratio-law','two-geometries'].includes(id)) {
      const offset = id === 'two-geometries' ? 0 : 1
      parts.push('### Contents', chapters.slice(1).map(c =>
        '- [' + (c.number ? c.number + ' ' : '') + c.title + '](/research/' + id + '/' + c.slug +
        ') · printed p. ' + (c.firstPage - offset)).join('\n'))
    }
  }
  const article = parts.join('\n\n') + '\n'
  files.set('public' + path, article)
  ledger.manuscript = {url: path, sha256: createHash('sha256').update(article).digest('hex'), units: chapters.length}
}
