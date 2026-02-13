// eslint.config.js
import js from '@eslint/js';
import globals from 'globals';
import prettier from 'eslint-plugin-prettier';
import prettierConfig from 'eslint-config-prettier';

export default [
  // ===========================
  // Base ESLint Recommended Rules
  // ===========================
  js.configs.recommended,

  // ===========================
  // Backend (Node) Rules
  // ===========================
  {
    files: ['backend/**/*.js'],
    languageOptions: {
      globals: globals.node,
      ecmaVersion: 'latest',
      sourceType: 'module',
    },
    rules: {
      // Backend-specific overrides (if any)
    },
  },

  // ===========================
  // Frontend (Browser/React) Rules
  // ===========================
  {
    files: ['frontend/**/*.{js,jsx}'],
    languageOptions: {
      globals: globals.browser,
      ecmaVersion: 'latest',
      sourceType: 'module',
    },
    plugins: {
      react: 'eslint-plugin-react',
      'react-hooks': 'eslint-plugin-react-hooks',
    },
    rules: {
      // React rules
      'react/react-in-jsx-scope': 'off', // if using React 17+
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
    },
  },

  // ===========================
  // Prettier Integration
  // ===========================
  prettierConfig,
  {
    plugins: { prettier },
    rules: {
      // Treat Prettier formatting issues as errors
      'prettier/prettier': 'error',
    },
  },

  // ===========================
  // Ignore Unnecessary Files
  // ===========================
  {
    ignores: ['node_modules', 'Secrets', 'DB', 'Cloudflare', 'build', 'dist'],
  },
];
