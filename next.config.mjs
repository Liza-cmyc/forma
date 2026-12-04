/** @type {import('next').NextConfig} */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const isStaticExport = process.env.NEXT_OUTPUT === "export";

const nextConfig = {
  // GitHub Pages needs a fully static export. Vercel builds natively,
  // which keeps image optimisation and its own CDN pipeline.
  ...(isStaticExport ? { output: "export", trailingSlash: true } : {}),
  basePath,
  images: {
    unoptimized: isStaticExport,
  },
};

export default nextConfig;
