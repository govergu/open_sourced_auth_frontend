// The Browser Shield (Security Headers)
// This is the layer most devs forget. You must define what the browser is allowed to do via next.config.ts.

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async headers() {
    return [
      {
        // Apply these headers to all routes in your application
        source: "/:path*",
        headers: [
          {
            key: "X-Frame-Options",
            value: "DENY", // Prevents your site from being framed (Anti-Clickjacking)
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff", // Prevents the browser from guessing content types
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin", // Protects privacy of where users came from
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()", // Disable hardware access unless needed
          },

          // {
          //   key: "Content-Security-Policy",
          //   value:
          //     "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; connect-src 'self' http://localhost:5000;",
          // },
        ],
      },
    ];
  },
};

export default nextConfig;
