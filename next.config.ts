import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  // GitHub Pages serves the site from /<repository name>
  basePath: process.env.NODE_ENV === "production" ? "/Montassar" : "",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default config;
