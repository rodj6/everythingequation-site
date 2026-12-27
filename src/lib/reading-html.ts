import { readFile } from "node:fs/promises";
import katex from "katex";
import { excerptMath } from "@/app/discovery/excerpt-math";

const checkedDisplay = /(<details class="rh-formula-transcript"><summary>Checked LaTeX<\/summary>[\s\S]*?<pre id="[^"]+">)([\s\S]*?)(<\/pre><\/details>)/g;
const htmlEntities: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', "#x27": "'" };
const decode = (value: string) => value.replace(/&(amp|lt|gt|quot|#x27);/g, (_, key: string) => htmlEntities[key]);

// Only explicitly checked readings receive a second rendering. The early
// positional strings describe the locations of glyphs and are not LaTeX.
export function checkedResearchHtml(html: string) {
  if (!html.includes("Checked LaTeX") && !html.includes("data-joined-reading")) return html;
  const opts = { throwOnError: true, trust: false, strict: "ignore" } as const;
  const figures = html.replace(/<figure class="rh-formula" [^>]*>[\s\S]*?<\/figure>/g, figure => {
    const m = /<details class="rh-formula-transcript"><summary>Checked LaTeX<\/summary><pre id="[^"]+">([\s\S]*?)<\/pre><\/details>/.exec(figure);
    if (!m) return figure;
    const rows = excerptMath(decode(m[1]), true).map(p => {
      if (!p.tex) throw Error("Incomplete checked mathematical reading");
      const math = katex.renderToString(p.tex, { ...opts, displayMode: true });
      return '<div class="edition-formula rh-semantic-display" tabindex="0">' + math + '</div>';
    }).join("");
    const pair = /data-equation-part="([12])" data-equation-pair="(p-[0-9]+-b-[0-9]+)"/.exec(figure);
    const link = pair ? '<a class="rh-paired-reading" href="#' + pair[2] + '">' +
      (pair[1] === "1" ? "Continue to the second part" : "Return to the first part") + '</a>' : "";
    if (figure.includes('data-assembled="true"')) {
      // A printed line can continue at the opposite margin on the next
      // line. Offer the combined reading first and keep the original ink.
      const start = figure.indexOf('<div class="rh-formula-original"');
      if (start < 0) throw Error("Missing original formula");
      return figure.slice(0, start) + rows + '<details class="rh-printed-source"><summary>Printed form</summary>' +
        figure.slice(start, m.index) + '</details>' + link + figure.slice(m.index);
    }
    return figure.replace(m[0], () => link + m[0].replace('</summary>', () => '</summary>' + rows));
  });
  // Supply a math tree to a screen reader while keeping the visible
  // inline symbol and its focusable, selectable transcription.
  return figures.replace(/(<span class="rh-inline-math" [^>]*?data-joined-reading="[^"]+"[^>]*?) aria-label="\$([^"]+)\$">/g,
    (_, start: string, tex: string) => start + '><span class="sr-only">' +
      katex.renderToString(decode(tex), { ...opts, output: "mathml" }) + '</span>');
}

export async function readReadingHtml(path: string) {
  const html = await readFile(path, "utf8");
  return html.replace(checkedDisplay, (details, _start, notation: string) => {
    const latex = decode(notation);
    const math = katex.renderToString(latex, { displayMode: true, throwOnError: true, trust: false, strict: "ignore" });
    return '<div class="rh-semantic-display">' + math + "</div>" + details;
  });
}
