/** @type {import('next').NextConfig} */
const nextConfig = {
  // All images are downloaded into public/images (wayfinder ticket 04) —
  // no remote image hosts are needed.
  images: {
    remotePatterns: [],
  },
}

export default nextConfig
