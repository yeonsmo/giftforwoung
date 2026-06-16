import type { NextConfig } from "next";

// "standalone" output is only needed for the local desktop (Electron) build,
// which runs .next/standalone/server.js. On Vercel (VERCEL=1) leave it unset so
// Vercel uses its own optimized build output.
const isVercel = process.env.VERCEL === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(isVercel ? {} : { output: "standalone" }),
  // Large file uploads (video) bypass the 4.5MB serverless payload limit by
  // uploading directly to Cloud Storage (Supabase Storage or Vercel Blob) and
  // passing the resulting URL to the analysis engine. See lib/storage.
};

export default nextConfig;
