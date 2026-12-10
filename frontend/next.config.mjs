/** @type {import('next').NextConfig} */
const nextConfig = {
  // Output standalone to optimize for Docker
  output: 'standalone',
  
  // Disable image optimization in development (optional)
  images: {
    unoptimized: true,
  },
  
  // Ignore ESLint errors during build
  eslint: {
    ignoreDuringBuilds: true,
  },
  
  // Ignore TypeScript errors during build
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
