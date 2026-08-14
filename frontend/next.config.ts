import path from "path";
import type { NextConfig } from "next";

const backend = (process.env.BACKEND_ORIGIN || "http://127.0.0.1:8009").trim().replace(/\/$/, "");

const LEGACY: Record<string, string> = {
  memory: "/neuroscience/memory",
  attention: "/neuroscience/attention",
  stress: "/neuroscience/stress",
  anxiety: "/brain-and-behavior/why-we-get-anxious",
  motivation: "/psychology/motivation",
  "habit-formation": "/neuroscience/habits",
  "emotional-regulation": "/psychology/emotional-regulation",
  "sleep-and-the-brain": "/neuroscience/sleep",
  "decision-making": "/neuroscience/decision-making",
  "relationships-and-psychology": "/psychology/social-psychology",
  rumination: "/brain-and-behavior/why-we-ruminate",
  "cognitive-biases": "/psychology/cognitive-biases",
  reward: "/neuroscience/reward-system",
  learning: "/neuroscience/habits",
  emotion: "/neuroscience/emotion",
  "executive-function": "/neuroscience/attention",
  "hpa-axis": "/neuroscience/stress",
  attachment: "/psychology/attachment",
  "social-cognition": "/psychology/social-psychology",
  worry: "/brain-and-behavior/why-we-overthink",
  fear: "/brain-and-behavior/why-we-get-anxious",
  avoidance: "/brain-and-behavior/why-we-avoid-things",
  interoception: "/neuroscience/emotion",
  procrastination: "/brain-and-behavior/why-we-procrastinate",
  "depression-adjacent": "/brain-and-behavior/why-we-ruminate",
};

const PRIVATE = [
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/verify-email",
  "/auth/:path*",
  "/admin",
  "/admin/:path*",
  "/app",
  "/app/:path*",
  "/api/:path*",
];

const nextConfig: NextConfig = {
  trailingSlash: false,
  outputFileTracingRoot: path.resolve(process.cwd()),
  env: {
    BACKEND_ORIGIN: backend,
  },
  async redirects() {
    return [
      { source: "/settings", destination: "/app/settings", permanent: false },
      { source: "/settings/:path*", destination: "/app/settings/:path*", permanent: false },
      ...Object.entries(LEGACY).map(([source, destination]) => ({
        source: `/${source}`,
        destination,
        permanent: true,
      })),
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
      ...PRIVATE.map((source) => ({
        source,
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      })),
    ];
  },
};

export default nextConfig;
