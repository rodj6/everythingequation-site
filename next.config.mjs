import createMDX from "@next/mdx";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import remarkFrontmatter from "remark-frontmatter";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { browserHeaders } from "./scripts/security-policy.mjs";
import { historicalHeadings } from "./scripts/historical-headings.mjs";

const projectRoot = dirname(fileURLToPath(import.meta.url));

const withMDX = createMDX({
  extension: /\.mdx?$/,
  options: {
    // remark-frontmatter strips YAML frontmatter blocks from rendered MDX.
    // Frontmatter metadata itself is parsed by scripts/generate-content-maps.mjs.
    // remark-gfm enables pipe tables (used heavily by the monograph web edition).
    remarkPlugins: [remarkFrontmatter, remarkGfm, remarkMath, historicalHeadings],
    rehypePlugins: [rehypeKatex],
  },
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["ts", "tsx", "js", "jsx", "md", "mdx"],
  outputFileTracingRoot: projectRoot,
  outputFileTracingExcludes: {
    "*": [
      "content/research-editions/common-arithmetic-integers/text/**/*",
      "content/research-editions/reflective-mathematics/text/**/*",
    ],
    "/research/common-arithmetic-integers/\\[chapter\\]": [
      "content/research-editions/common-arithmetic-integers/text/**/*",
    ],
    "/research/reflective-mathematics/\\[chapter\\]": [
      "content/research-editions/reflective-mathematics/text/**/*",
    ],
  },
  outputFileTracingIncludes: {
    "/arithmetic/absolute-shtuka": ["./content/exhibitions/absolute-shtuka/index.html"],
    "/research/reflective-mathematics/\\[chapter\\]": [
      "./content/research-editions/reflective-mathematics/*.html.gz",
      "./content/research-editions/reflective-mathematics/chapters.json",
      "./public/research-data/reading/reflective-mathematics.json",
    ],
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
      // In development this rule comes after the route's own policy. Allow the exhibition its embedded fonts there too.
      ...(process.env.NODE_ENV === "development" ? [{ source: "/arithmetic/absolute-shtuka", headers: [{ key: "Content-Security-Policy", value: browserHeaders({ development: true })[0].value.replace("font-src 'self'", "font-src 'self' data:") }] }] : []),
      { source: "/:asset(fonts|atlas-stills|atlas-photos)/:version/:file*", headers: immutable },
    ];
  },

  // Legacy routes from the Everything Equation era. Old URLs keep working
  // but land on the current Shadow Theory pages.
  async redirects() {
    return [
      // The exhibition is an unalterable document without social tags. When a message
      // or a post asks for a link preview, show it the page that carries the artwork.
      // Search engines are not in this list: they read the exhibition itself.
      {
        source: "/arithmetic/absolute-shtuka",
        has: [{ type: "header", key: "user-agent", value: "(?:.*)(?:facebookexternalhit|Facebot|Twitterbot|LinkedInBot|Slackbot|Discordbot|TelegramBot|WhatsApp|SkypeUriPreview|Pinterestbot|redditbot|Mastodon|Bluesky)(?:.*)" }],
        destination: "/arithmetic/absolute-shtuka/mathematics",
        permanent: false,
      },
      // The predecessor contains distinct historical claims; preserve its anchors
      // in an explicitly subordinate archive rather than remapping them to SPC-2.
      { source: "/problems/consciousness-field-theorem", destination: "/legacy/consciousness-field-theorem", permanent: true },
      { source: "/research", destination: "/research-map", permanent: true },
      { source: "/shadow-theory", destination: "/framework", permanent: true },
      // In the Museum, Conventions and normalisations became B.2.
      // Constrain each earlier address by its full slug. Never rewrite
      // every B.2 through B.7 link, which would loop on current chapters.
      ...[
        "custom-analytic-number-theory",
        "combinatorial-algebra-fitting-bounds-lattices-weyl-modules-and-green",
        "normalised-cm-elliptic-curve-model-and-semilinear-weil-intertwining",
        "unitary-weil-representation-period-vanishing-theta-towers-siegel-wei",
        "p-adic-hodge-frames-selmer-bounds-tadi-chains-taylor-wiles-and-trace",
        "archimedean-discrete-series-haar-tubes-bruhat-disintegration-density",
      ].map((slug, i) => ({
        source: "/riemann-hypothesis/reader/b-" + (i + 2) + "-" + slug,
        destination: "/riemann-hypothesis/reader/b-" + (i + 3) + "-" + slug,
        permanent: true,
      })),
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
