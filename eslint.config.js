import js from '@eslint/js';
export default [
  { ignores: ['dist/**'] },
  { ...js.configs.recommended, files: ['**/*.{js,jsx}'],
    languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } },
      globals: { window: 'readonly', document: 'readonly' } },
    rules: { ...js.configs.recommended.rules, 'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z]' }] }
  }
];
