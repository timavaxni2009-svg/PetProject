import type { NextConfig } from "next";

const nextConfig: NextConfig = {

  output: 'export', // Включает статический экспорт
  basePath: 'https://timavaxni2009-svg.github.io/PetProject/',
  images: {
    unoptimized: true,
  },

  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

module.exports = nextConfig;

export default nextConfig;
