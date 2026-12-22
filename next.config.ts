import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  experimental: {
    globalNotFound: true,
    cpus: 2,
  },
  enablePrerenderSourceMaps: false,
}

export default nextConfig
