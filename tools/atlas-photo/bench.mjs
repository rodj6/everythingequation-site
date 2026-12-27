/** Bundle page.ts, serve it with the site's own fonts and photographs, and open it in Chrome. */
import { createRequire } from "node:module";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
export const root = path.resolve(here, "../..");
// esbuild and playwright-core are not packages of the site: ESBUILD_ROOT, PLAYWRIGHT_ROOT and CHROME_BIN say where they are.
const esbuild = createRequire(import.meta.url)(process.env.ESBUILD_ROOT);
const TYPES = { ".js": "text/javascript", ".html": "text/html", ".woff2": "font/woff2", ".webp": "image/webp" };

export async function bench({ sharp = 1 } = {}) {
  const result = await esbuild.build({
    entryPoints: [path.join(here, "page.ts")], bundle: true, write: false, format: "iife", target: "es2022", logLevel: "warning", tsconfig: path.join(root, "tsconfig.json"),
    plugins: sharp > 1 ? [{ name: "sharp-engraving", setup(build) {
      // Engravings are drawn larger for the photographs than the live picture needs.
      build.onLoad({ filter: /engine[\\/]textures\.ts$/ }, (args) => {
        const text = fs.readFileSync(args.path, "utf8");
        const next = text.replace("const canvas = makeCanvas(options.width, options.height);", `const S = options.width > 2000 ? 2 : ${sharp}; const canvas = makeCanvas(options.width * S, options.height * S);`).replace(/(export function engravingTexture[\s\S]*?getContext\("2d"\)!;)/, "$1 ctx.scale(S, S);");
        if (next === text) throw new Error("textures.ts has changed: update the engraving patch in bench.mjs");
        return { contents: next, loader: "ts" };
      });
    } }] : [],
  });
  const font = (family, file, extra = "") => `@font-face{font-family:"${family}";src:url("/fonts/v1/${file}");${extra}}`;
  const html = `<!doctype html><meta charset=utf-8><style>body{margin:0;background:#08090b}${font("Source Serif 4", "source-serif-4-greek-wght-normal.woff2", "font-weight:200 900;unicode-range:U+0370-03FF")}${font("IBM Plex Sans", "ibm-plex-sans-latin-wght-normal.woff2", "font-weight:100 700")}${font("IBM Plex Mono", "ibm-plex-mono-latin-500-normal.woff2", "font-weight:500")}</style><body><script src=/page.js></script>`;
  const server = http.createServer((request, response) => {
    const name = decodeURIComponent(new URL(request.url, "http://x").pathname);
    if (name === "/") return response.setHeader("content-type", "text/html"), response.end(html);
    if (name === "/page.js") return response.setHeader("content-type", "text/javascript"), response.end(result.outputFiles[0].text);
    const file = path.join(root, "public", path.normalize(name));
    if (!file.startsWith(path.join(root, "public")) || !fs.existsSync(file)) return (response.statusCode = 404), response.end();
    response.setHeader("content-type", TYPES[path.extname(file)] ?? "application/octet-stream");
    response.end(fs.readFileSync(file));
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT);
  const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN, headless: true, args: ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"] });
  const page = await browser.newPage({ viewport: { width: 1600, height: 1230 } });
  page.on("console", (message) => { if (["error", "warning"].includes(message.type()) && !/GPU stall|404/.test(message.text())) console.log("page:", message.text().slice(0, 300)); });
  page.on("pageerror", (error) => console.log("page error:", String(error).slice(0, 400)));
  await page.goto(`http://127.0.0.1:${server.address().port}/`);
  return { page, close: async () => { await browser.close(); server.close(); } };
}
