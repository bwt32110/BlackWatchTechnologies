/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Fonts are loaded at runtime via a <link> in the root layout, so skip
  // Next's build-time font optimization (which would try to fetch them).
  optimizeFonts: false,
};

export default nextConfig;
