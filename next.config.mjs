/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'app-area.radianbd.com' },
      { protocol: 'https', hostname: 'radianbd.com' },
    ],
  },
}

export default nextConfig
