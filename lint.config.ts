import type { OxlintConfig } from "vite-plus/lint";

// Shared with eslint.config.mjs, which turns off every ESLint rule listed here.
export const lintConfig = {
  plugins: ["eslint", "typescript", "unicorn", "oxc", "import", "vue", "vitest"],
  jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
  categories: {
    correctness: "error",
    suspicious: "warn",
  },
  rules: {
    "vite-plus/prefer-vite-plus-imports": "error",
    complexity: ["error", { max: 10 }],
    "no-nested-ternary": "error",
    "no-console": ["error", { allow: ["warn", "error"] }],
    "typescript/no-explicit-any": "error",
    "typescript/consistent-type-assertions": ["error", { assertionStyle: "never" }],
  },
  options: { typeAware: true, typeCheck: true },
} satisfies OxlintConfig;
