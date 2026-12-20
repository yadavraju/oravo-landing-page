/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Permanent (308) redirects pass ranking signals to the target. These used to
  // be page.tsx files calling redirect(), which answers 307 (temporary) and kept
  // the old URLs in the sitemap.
  async redirects() {
    return [
      { source: "/wispr-flow-alternative", destination: "/compare/wispr-flow", permanent: true },
      { source: "/dragon-alternative", destination: "/compare/dragon", permanent: true },
    ];
  },
}

export default nextConfig