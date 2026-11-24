import { fixupConfigRules } from '@eslint/compat';
import { FlatCompat } from '@eslint/eslintrc';
import js from '@eslint/js';
import prettier from 'eslint-plugin-prettier';
import { defineConfig } from 'eslint/config';
import fs from 'node:fs';
import path from 'node:path';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import unusedImports from 'eslint-plugin-unused-imports';
import importPlugin from 'eslint-plugin-import';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const compat = new FlatCompat({
  baseDirectory: __dirname,
  recommendedConfig: js.configs.recommended,
  allConfig: js.configs.all,
});

// Files that may still break the component standard (.claude/rules/components.md).
// Shared with scripts/check-components.sh; remove an entry once its file is rewritten.
const legacyComponents = fs
  .readFileSync(path.join(__dirname, 'scripts/legacy-components.txt'), 'utf8')
  .split('\n')
  .filter((line) => line.trim() !== '' && !line.startsWith('#'));

const libraryBans = {
  '@typescript-eslint/no-explicit-any': 'error',
  'no-restricted-imports': [
    'error',
    {
      patterns: [
        {
          group: ['./*', '../*'],
          message: "Use the '@/' alias, not a relative path (see .claude/rules/library-typescript.md).",
        },
      ],
    },
  ],
  'no-restricted-syntax': [
    'error',
    {
      selector: "ImportSpecifier[imported.name='cloneElement'], CallExpression[callee.name='cloneElement'], CallExpression[callee.property.name='cloneElement']",
      message: 'cloneElement is banned. Pass state through component context instead (see .claude/rules/components.md).',
    },
    {
      selector: "ImportSpecifier[imported.name='forwardRef'], CallExpression[callee.name='forwardRef'], CallExpression[callee.property.name='forwardRef']",
      message: 'forwardRef is banned. React 19 passes ref as a prop.',
    },
  ],
};

export default defineConfig([
  {
    extends: fixupConfigRules(compat.extends('@react-native', 'prettier')),
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
    },
    plugins: {
      prettier,
      import: importPlugin,
      'simple-import-sort': simpleImportSort,
      'unused-imports': unusedImports,
    },
    rules: {
      'react/react-in-jsx-scope': 'off',
      'prettier/prettier': 'error',
      'simple-import-sort/imports': 'error',
      'simple-import-sort/exports': 'error',
      'import/first': 'error',
      'import/newline-after-import': 'error',
      'import/no-duplicates': 'error',
      'unused-imports/no-unused-imports': 'error',
    },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: libraryBans,
  },
  {
    files: ['example/**/*.{ts,tsx}'],
    rules: { '@typescript-eslint/no-explicit-any': 'error' },
  },
  {
    files: legacyComponents,
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      'no-restricted-syntax': 'off',
    },
  },
  {
    ignores: [
      'node_modules/',
      'lib/',
      'logs/',
      '.claude/',
      'example/.expo/',
      'example/expo-env.d.ts',
      'eslint.config.mjs',
      'prettier-plugin.js',
      '**/*.js',
    ],
  },
]);
