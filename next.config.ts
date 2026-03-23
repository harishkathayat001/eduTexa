import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH;

const nextConfig: NextConfig = {
  // GitHub Pages only serves static files, so we export the site as HTML/CSS/JS.
  output: "export",
  // For Vercel/root deployments keep this empty; set NEXT_PUBLIC_BASE_PATH for subpath hosting.
  basePath,
  assetPrefix: basePath,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
    // Static export does not include Next's image optimizer routes.
    unoptimized: true,
  },
};

export default nextConfig;
