import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          // Allow Webflow to embed this site in an iframe
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'self' https://*.webflow.io https://*.webflow.com https://*.webflow-enterprise.com",
          },
          // Override Next.js default SAMEORIGIN restriction
          {
            key: "X-Frame-Options",
            value: "ALLOWALL",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
