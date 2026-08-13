import path from "path";
import type { NextConfig } from "next";

// Must match the running FastAPI port (see frontend/.env.local).
const backend = (process.env.BACKEND_ORIGIN || "http://127.0.0.1:8009").trim().replace(/\/$/, "");

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.resolve(process.cwd()),
  env: {
    BACKEND_ORIGIN: backend,
  },
  async redirects() {
    return [
      { source: "/settings", destination: "/app/settings", permanent: false },
      { source: "/settings/:path*", destination: "/app/settings/:path*", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
        ],
      },
    ];
  },
  // API traffic goes through app/api/[...path]/route.ts so SSE streaming is not buffered by rewrites.
};

export default nextConfig;
