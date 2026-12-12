/** Shared browser policy. Production script hashes are supplied by postbuild. */
export const HEADER_MARKER = 'x-shadow-static-csp';

// The only frames the site's pages may embed: the YouTube player, used for the
// museum film at /riemann-hypothesis. Add an origin here only for a player the
// site really embeds; every other frame stays blocked.
export const FRAME_SOURCES = ['https://www.youtube.com'];

export function contentSecurityPolicy(hashes = [], { development = false } = {}) {
  if (hashes.some(value => !/^'sha256-[A-Za-z0-9+/]{43}='$/.test(value))) {
    throw new Error('Invalid inline-script CSP hash');
  }
  return [
    "default-src 'self'",
    `script-src 'self'${development ? " 'unsafe-inline' 'unsafe-eval'" : ''}${hashes.length ? ' ' + hashes.join(' ') : ''}`,
    "script-src-attr 'none'",
    // KaTeX and the interactive Atlas use style attributes. This permission is
    // limited to styles; executable inline scripts remain hash restricted.
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    `connect-src 'self'${development ? ' ws: wss:' : ''}`,
    "media-src 'self'",
    "worker-src 'self' blob:",
    "object-src 'none'",
    `frame-src ${FRAME_SOURCES.join(' ')}`,
    "base-uri 'none'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join('; ');
}

export function browserHeaders({ development = false } = {}) {
  return [
    { key: 'Content-Security-Policy', value: contentSecurityPolicy([], { development }) },
    { key: 'X-Frame-Options', value: 'DENY' },
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    {
      key: 'Permissions-Policy',
      // The embedded film player may go full screen; nothing else may.
      value: `camera=(), microphone=(), geolocation=(), payment=(), display-capture=(), xr-spatial-tracking=(), fullscreen=(self ${FRAME_SOURCES.map(source => `"${source}"`).join(' ')})`,
    },
  ];
}
