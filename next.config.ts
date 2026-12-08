import { NextConfig } from 'next'

// Pages are prerendered, so inline scripts cannot carry a per-request nonce: 'unsafe-inline' stays, everything external is blocked.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'"
].join('; ')

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' }
]

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // STATIC_EXPORT=1 pnpm build:static -> plain HTML/CSS/JS in out/ (for local testing or any static host; headers must be set on that host)
  ...(process.env.STATIC_EXPORT
    ? { output: 'export' as const, trailingSlash: true }
    : process.env.NODE_ENV === 'production'
      ? { headers: async () => [{ source: '/:path*', headers: securityHeaders }] }
      : {}),
  images: {
    unoptimized: true,
  },
  eslint: {
    // Temporarily ignore ESLint during builds to enable deployment
    ignoreDuringBuilds: true,
  },
  typescript: {
    // We want TypeScript errors to be treated as build failures
    ignoreBuildErrors: false,
  }
}

export default nextConfig
