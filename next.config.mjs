/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // The files in public/images are already compressed to the size they need
    unoptimized: true,
  },
}

export default nextConfig
