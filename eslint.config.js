import js from "@eslint/js";
import globals from "globals";

export default [
  js.configs.recommended,

  {
    files: ["backend/**/*.js"],
    languageOptions: {
      globals: globals.node
    }
  },

  {
    files: ["frontend/**/*.{js,jsx}"],
    languageOptions: {
      globals: globals.browser
    }
  },

  {
    ignores: [
      "node_modules",
      "Secrets",
      "DB",
      "Cloudflare"
    ]
  }
];
