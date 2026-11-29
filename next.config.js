/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  env: {
    // Exposed to the embedded Studio (it runs in the browser)
    SANITY_STUDIO_PREVIEW_ORIGIN: process.env.SANITY_STUDIO_PREVIEW_ORIGIN || '',
  },
}
module.exports = nextConfig
