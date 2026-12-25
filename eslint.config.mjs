// @ts-check
import oxlint from "eslint-plugin-oxlint";
// oxlint-disable-next-line import/no-named-as-default -- Nuxt's documented import
import withNuxt from "./.nuxt/eslint.config.mjs";
import { lintConfig } from "./lint.config.ts";

// Only rules Oxlint can't run live here. Formatting belongs to Oxfmt.
export default withNuxt(
  {
    files: ["**/*.{ts,vue}"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: "TSEnumDeclaration",
          message: "Use a literal union or an `as const` object instead of an enum.",
        },
        {
          selector: "IfStatement > .alternate",
          message: "Avoid `else`. Return early instead.",
        },
      ],
    },
  },
  {
    files: ["**/*.vue"],
    rules: {
      "vue/define-props-destructuring": "error",
      "vue/max-template-depth": ["error", { maxDepth: 8 }],
      "vue/no-unused-properties": "error",
      "vue/no-unused-refs": "error",
      "vue/prefer-use-template-ref": "error",
    },
  },
).append(...oxlint.buildFromOxlintConfig(lintConfig));
