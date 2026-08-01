import { defineConfig } from "vite-plus/pack";

export default defineConfig({
  format: ["esm", "cjs"],
  platform: "browser",
  dts: {
    tsgo: true,
  },
  exports: true,
  sourcemap: true,
});