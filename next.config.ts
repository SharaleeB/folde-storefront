import type { NextConfig } from 'next';

const isGitHubPages = process.env.GITHUB_ACTIONS === 'true';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  // GitHub project pages live under /<repository-name>; local/Vercel builds use the root.
  basePath: isGitHubPages ? '/folde-storefront' : '',
};

export default nextConfig;
