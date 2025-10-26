// Separate config for running Storybook tests with Vitest.

import path from "node:path";
import { fileURLToPath } from "node:url";

import { mergeConfig, defineConfig } from "vitest/config";
import viteConfig from "./vite.config";

import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";

const dirname =
  typeof __dirname !== "undefined"
    ? __dirname
    : path.dirname(fileURLToPath(import.meta.url));

export default mergeConfig(
  viteConfig,
  defineConfig({
    plugins: [
      storybookTest({
        configDir: path.join(dirname, ".storybook"),
      }),
    ],
    test: {
      name: "storybook",
      exclude: ["**/node_modules/**"],
      browser: {
        enabled: true,
        headless: true,
        provider: "playwright",
        instances: [{ browser: "chromium" }, { browser: "firefox" }],
      },
      setupFiles: [".storybook/vitest.setup.ts"],
    },
  })
);
