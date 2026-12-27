// The archive wraps each of these notes in a page with its own title. The
// original contents list is authoritative, including its abbreviated URLs.
const linkedNotes = new Set([
  'arrow-of-time', 'cosmological-constant', 'dark-sector', 'lawhood', 'mathematical-foundations',
])
function descend(node, fn) {
  fn(node)
  for (const child of node.children ?? []) descend(child, fn)
}

export function historicalHeadings() {
  return (tree, file) => {
    const match = file.path?.replaceAll('\\', '/').match(/(?:^|\/)content\/manual\/(pages|problems)\/([^/]+)\.mdx$/)
    if (!match) return
    const headings = tree.children.filter(n => n.type === 'heading')
    // Quantum Measurement has literal anchors. The older Consciousness
    // Field account has its own generated anchors in its page component.
    if (match[1] === 'problems' && linkedNotes.has(match[2])) {
      const contents = tree.children.findIndex(n => n.type === 'heading' && n.depth === 2 && n.children[0]?.value === 'Contents')
      const links = []
      const list = tree.children[contents + 1]
      if (list?.type === 'list') descend(list, node => {
        if (node.type === 'link' && node.url.startsWith('#')) links.push(decodeURIComponent(node.url.slice(1)))
      })
      const sections = tree.children.slice(contents + 1).filter(n => n.type === 'heading' && n.depth === 2)
      if (contents < 0 || !links.length || links.length !== sections.length || new Set(links).size !== links.length)
        throw Error('Check the archived table of contents in ' + file.path)
      sections.forEach((section, i) => {
        const data = section.data ??= {}
        data.hProperties = { ...data.hProperties, id: links[i], className: ['scroll-mt-24','mt-10','mb-2','text-xl','font-semibold'] }
      })
    }
    if (headings[0]?.depth === 1) descend(tree, node => {
      if (node.type === 'heading') node.depth = Math.min(6, node.depth + 1)
    })
  }
}
