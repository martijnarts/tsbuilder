import { defineConfig } from "vitest/config";
import dts from "vite-plugin-dts";
import { doctest } from "vite-plugin-doctest";

export default defineConfig({
  build: {
    // The browsers that version 1.0.1 supports. The Vite default drops some of them.
    target: ["es2020", "edge88", "firefox78", "chrome87", "safari14"],
    lib: {
      entry: "src/index.ts",
      name: "tsbuilder",
    },
  },
  plugins: [dts({ bundleTypes: true }), doctest()],
  test: {
    includeSource: ["./src/**/*.test.ts", "./README.md"],
    typecheck: {
      include: ["src/**/*.test.ts"],
    },
  },
});
