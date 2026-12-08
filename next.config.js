/** @type {import('next').NextConfig} */
// Served from the root of the custom domain (https://xingchengzhou.com/),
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
