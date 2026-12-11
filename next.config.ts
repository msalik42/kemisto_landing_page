import type { NextConfig } from "next";
const config: NextConfig = {
  poweredByHeader: false,
  experimental: { workerThreads: true, useTypeScriptCli: false, cpus: 2 },
};
export default config;
