import type { NextConfig } from 'next'

const isGhPages = process.env.GITHUB_PAGES === '1'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(isGhPages
    ? {
        output: 'export',
        basePath: '/hcm-edumaster',
        assetPrefix: '/hcm-edumaster/',
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {}),
}

export default nextConfig
