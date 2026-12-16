import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    // Kod nie używa next/image — wyłącza publiczny optymalizator /_next/image
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },
}

export default nextConfig
