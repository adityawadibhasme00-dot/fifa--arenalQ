import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  typedRoutes: false,
  // Pin tracing to this repo root (silences stray parent-lockfile inference).
  outputFileTracingRoot: process.cwd()
};

export default nextConfig;
