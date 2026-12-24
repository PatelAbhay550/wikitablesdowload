/** @type {import('next').NextConfig} */
const nextConfig = {
  // SheetJS ships as CommonJS — transpile it so it bundles cleanly in the client build
  transpilePackages: ['xlsx'],
};

export default nextConfig;