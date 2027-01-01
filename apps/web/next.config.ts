import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const demo = process.env.NEXT_PUBLIC_OSMA_DEMO === "true" || process.env.OSMA_DEMO === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Docker still uses the standalone Node server. The Netlify demo build is a
  // normal Next.js output so the OpenNext runtime can publish it.
  output: demo ? undefined : "standalone",
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
