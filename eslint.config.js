import { defineConfig } from "eslint/config";
import js from "@eslint/js";
import eslintConfigPrettier from "eslint-config-prettier/flat";

export default defineConfig([
  {
    languageOptions: {
      ecmaVersion: 2026,
    },
    plugins: {
      react: reactPlugin,
    },
    rules: {
      ...js.configs.recommended.rules,
    },
  },
  // Do not have the linter interfere with the Prettier formatter
  eslintConfigPrettier,
]);
