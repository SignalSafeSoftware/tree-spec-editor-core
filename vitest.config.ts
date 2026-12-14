import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const packageRoot = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
    resolve: {
        alias: [
            {
                find: "@signalsafe/tree-spec-editor-core",
                replacement: path.resolve(packageRoot, "src/index.ts"),
            },
            {
                find: /^@signalsafe\/tree-spec-editor-core\/(.+)$/,
                replacement: path.resolve(packageRoot, "src") + "/$1",
            },
        ],
    },
    test: {
        environment: "node",
        include: ["tests/**/*.test.ts", "tests/**/*.test.mjs"],
        coverage: {
            provider: "v8",
            thresholds: {
                statements: 100,
                branches: 100,
                functions: 100,
                lines: 100,
                perFile: true,
            },
            include: ["src/**", "scripts/**", "vitest.config.ts"],
            exclude: ["src/**/*.d.ts"],
            reporter: ["text", "lcov"],
            reportsDirectory: "coverage",
        },
    },
});
