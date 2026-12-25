import { fileURLToPath } from "node:url";

import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  test: {
    include: ["tests/**/*.test.ts"],
    coverage: {
      provider: "v8",
      // Logic that runs on the server or in tools. Pages and client components
      // are covered by the Playwright tests in e2e/ instead.
      include: ["src/lib/**/*.ts", "src/app/**/route.ts"],
      reporter: ["text", "html"],
      // CI fails if coverage drops below these floors. Raise them as tests grow.
      thresholds: { lines: 95, functions: 90, branches: 85, statements: 95 },
    },
  },
});
