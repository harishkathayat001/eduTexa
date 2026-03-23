import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages only serves static files, so we export the site as HTML/CSS/JS.
  output: "export",
  // If you deploy to `https://<user>.github.io/<repo>/`, keep basePath in sync with your repo name.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "/eduTexa",
  assetPrefix: process.env.NEXT_PUBLIC_BASE_PATH || "/eduTexa",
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
  /** Browsers request /favicon.ico by default; our icon lives at /icon.jpg (app/icon.jpg). */
  async rewrites() {
    return [{ source: "/favicon.ico", destination: "/icon.jpg" }];
  },
};

export default nextConfig;
