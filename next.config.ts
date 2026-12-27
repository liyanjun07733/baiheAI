import type { NextConfig } from "next";
import { readdirSync } from "node:fs";

const factoryAsset = /^factory-(?:data-|live-data\.js$|viewer\.html$)/i;
if (readdirSync("public").some((name) => factoryAsset.test(name))) {
  throw new Error("Factory exports cannot be deployed under public/");
}

const nextConfig: NextConfig = {};
export default nextConfig;
