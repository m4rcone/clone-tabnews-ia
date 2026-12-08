import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.ts"],
    // Sobe o `next start` uma vez antes dos testes e o desliga no final.
    globalSetup: ["tests/global-setup.ts"],
  },
});
