/** @type {import('next').NextConfig} */
// Served from the root of the GitHub Pages user site (https://ge25nab.github.io/),
// so no basePath is needed.
const basePath = '';

const nextConfig = {
  basePath,
  assetPrefix: basePath,
  images: {
    unoptimized: true,
  },
  output: 'export',
  trailingSlash: true,
  typescript: {
    ignoreBuildErrors: false,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

module.exports = nextConfig
