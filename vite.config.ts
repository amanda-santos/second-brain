import { defineConfig } from "vite-plus";
import { lintConfig } from "./lint.config";

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  fmt: {},
  lint: lintConfig,
});
