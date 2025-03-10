const tseslint = require("@typescript-eslint/eslint-plugin")
const tsparser = require("@typescript-eslint/parser")

/** @type {import("eslint").FlatConfig[]} */
module.exports = [
  {
    files: ["**/*.ts"],
    ignores: [
      "node_modules/",
      "dist/",
      "build/",
      "**/*.min.js",
    ],
    languageOptions: {
      parser: tsparser,
      parserOptions: {
        project: "./tsconfig.json",
      },
    },
    plugins: {
      "@typescript-eslint": tseslint,
    },
    rules: {
      "semi": ["error", "never"],
      "quotes": ["error", "single"],
      "@typescript-eslint/no-unused-vars": "warn",
      "@typescript-eslint/no-explicit-any": "warn",
    },
  },
]
