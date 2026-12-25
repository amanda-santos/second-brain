import type { OxlintConfig } from "vite-plus/lint";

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
    "unicorn/filename-case": ["error", { case: "kebabCase" }],
    "no-console": ["error", { allow: ["warn", "error"] }],
    "typescript/no-explicit-any": "error",
    "typescript/consistent-type-assertions": ["error", { assertionStyle: "never" }],
  },
  options: { typeAware: true, typeCheck: true },
} satisfies OxlintConfig;
