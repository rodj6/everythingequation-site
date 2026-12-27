import fs from "node:fs"
import path from "node:path"
import "@content/exhibitions/absolute-shtuka/entrance.css"

/** The author's entrance, word for word. Its look belongs to entrance.css in the exhibition package. */
const entrance = fs.readFileSync(path.join(process.cwd(), "content/exhibitions/absolute-shtuka/entrance.html"), "utf8").trim()

export default function AbsoluteShtukaEntrance() {
  return <section id="absolute-shtuka" className="ee-shtuka" aria-label="The Absolute Shtuka" dangerouslySetInnerHTML={{ __html: entrance }}/>
}
