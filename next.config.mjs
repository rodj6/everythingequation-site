import createMDX from "@next/mdx";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import remarkFrontmatter from "remark-frontmatter";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { browserHeaders } from "./scripts/security-policy.mjs";

const projectRoot = dirname(fileURLToPath(import.meta.url));

const withMDX = createMDX({
  extension: /\.mdx?$/,
  options: {
    // remark-frontmatter strips YAML frontmatter blocks from rendered MDX.
    // Frontmatter metadata itself is parsed by scripts/generate-content-maps.mjs.
    // remark-gfm enables pipe tables (used heavily by the monograph web edition).
    remarkPlugins: [remarkFrontmatter, remarkGfm, remarkMath],
    rehypePlugins: [rehypeKatex],
  },
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["ts", "tsx", "js", "jsx", "md", "mdx"],
  outputFileTracingRoot: projectRoot,
  outputFileTracingExcludes: {
    "*": ["content/research-editions/common-arithmetic-integers/text/**/*"],
    "/research/common-arithmetic-integers/\\[chapter\\]": [
      "content/research-editions/common-arithmetic-integers/text/**/*",
    ],
  },
  outputFileTracingIncludes: {
    "/research/common-arithmetic-integers/\\[chapter\\]": [
      "./content/research-editions/common-arithmetic-integers/*.html.gz",
      "./content/research-editions/common-arithmetic-integers/chapters.json",
    ],
  },
  poweredByHeader: false,
  // Reduce peak compilation memory for the complete mathematical editions.
  experimental: { webpackMemoryOptimizations: true, cpus: 2 },
  // The site uses original static image assets, not the image-optimization API.
  images: { unoptimized: true },

  async headers() {
    // Versioned folders: a changed file gets a new folder name, so these can be cached for a year.
    const immutable = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];
    return [
      {
        source: "/:path*",
        headers: browserHeaders({ development: process.env.NODE_ENV === "development" }),
      },
      { source: "/:asset(fonts|atlas-stills)/:version/:file*", headers: immutable },
    ];
  },

  // Legacy routes from the Everything Equation era. Old URLs keep working
  // but land on the current Shadow Theory pages.
  async redirects() {
    return [
      // The predecessor contains distinct historical claims; preserve its anchors
      // in an explicitly subordinate archive rather than remapping them to SPC-2.
      { source: "/problems/consciousness-field-theorem", destination: "/legacy/consciousness-field-theorem", permanent: true },
      { source: "/research", destination: "/research-map", permanent: true },
      { source: "/research-intelligence", destination: "/research-map", permanent: true },
      { source: "/tier-1", destination: "/legacy/tier-1", permanent: false },
      // NOTE: /monograph now serves the Version 1.0 TOE monograph web edition.
      // The historical Everything Equation era monograph page remains at
      // /legacy/monograph.
      {
        source: "/what-is-the-everything-equation",
        destination: "/legacy/what-is-the-everything-equation",
        permanent: false,
      },
    ];
  },
};

export default withMDX(nextConfig);
