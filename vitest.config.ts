import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: "unit",
          globals: true,
          include: ["src/**/*.test.ts", "quality/**/*.test.ts"],
        },
      },
    ],
  },
});
