import js from "@eslint/js";
import tseslint from "typescript-eslint";
import playwright from "eslint-plugin-playwright";
import prettier from "eslint-config-prettier/flat";
import prettierPlugin from "eslint-plugin-prettier";

export default [
  // ============================
  // Ignore generated folders
  // ============================
  {
    ignores: [
      "node_modules/",
      "playwright-report/",
      "test-results/",
      "dist/",
      ".playwright/",
    ],
  },

  // ============================
  // Base JavaScript rules
  // ============================
  js.configs.recommended,

  // ============================
  // TypeScript recommended rules
  // ============================
  ...tseslint.configs.recommended,

  // ============================
  // Global TS rules
  // ============================
  {
    files: ["**/*.ts"],
    rules: {
      "no-console": "warn",
      "no-unused-vars": "off",

      "@typescript-eslint/no-unused-vars": [
        "warn",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],

      "@typescript-eslint/explicit-function-return-type": "off",
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-non-null-assertion": "off",
    },
  },

  // ============================
  // Playwright Test Files
  // ============================
  {
    files: ["**/*.spec.ts", "**/*.test.ts"],
    plugins: {
      playwright,
    },
    rules: {
      // Playwright best practices
      "playwright/no-force-option": "warn",
      "playwright/no-wait-for-timeout": "warn",
      "playwright/prefer-web-first-assertions": "error",
      "playwright/prefer-strict-equal": "error",

      // Allow conditional expects
      "playwright/expect-expect": "off",

      // Test readability
      "max-lines-per-function": "off",
    },
  },

  // ============================
  // Page Object & helpers
  // ============================
  {
    files: ["src/pages/**/*.ts", "src/helpers/**/*.ts"],
    rules: {
      "playwright/expect-expect": "off",
    },
  },

  // ============================
  // Playwright config file
  // ============================
  {
    files: ["playwright.config.ts"],
    rules: {
      "no-console": "off",
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": "off",
    },
  },

  // ============================
  // Disable conflicting Prettier rules
  // ============================
  prettier,

  // ============================
  // Run Prettier via ESLint
  // ============================
  {
    plugins: {
      prettier: prettierPlugin,
    },
    rules: {
      "prettier/prettier": "error",
    },
  },
];
