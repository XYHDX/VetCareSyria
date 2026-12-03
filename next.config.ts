import { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // STATIC_EXPORT=1 pnpm build:static -> plain HTML/CSS/JS in out/ (for local testing or any static host)
  ...(process.env.STATIC_EXPORT ? { output: 'export' as const, trailingSlash: true } : {}),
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
