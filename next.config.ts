import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Keep `next dev` from writing AGENTS.md into the repository.
  agentRules: false,
  compiler: {
    styledComponents: true,
  },
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
