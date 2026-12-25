import next from "eslint-config-next/core-web-vitals";

const config = [{ ignores: ["out/", ".next/", "next-env.d.ts"] }, ...next];

export default config;
