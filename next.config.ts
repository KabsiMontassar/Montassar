import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  // GitHub Pages serves the site from /<repository name>
  basePath: "/Montassar",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default config;
