import js from '@eslint/js';
import globals from 'globals';
import react from 'eslint-plugin-react';

export default [
    { ignores: ['dist/**', 'coverage/**', 'public/mockServiceWorker.js', 'cypress/screenshots/**', 'cypress/videos/**'] },
    {
        files: ['**/*.{js,jsx,cjs}'],
        languageOptions: {
            parserOptions: { ecmaFeatures: { jsx: true } },
        },
        rules: { ...js.configs.recommended.rules },
    },
    {
        files: ['src/**/*.{js,jsx}', 'tests/**/*.jsx'],
        plugins: { react },
        languageOptions: { globals: globals.browser },
        rules: { 'react/jsx-uses-vars': 'error' },
    },
    {
        files: ['tests/**/*.{js,jsx,cjs}'],
        languageOptions: { globals: { ...globals.browser, ...globals.jest, ...globals.node } },
    },
    {
        files: ['cypress/**/*.js'],
        languageOptions: { globals: { ...globals.mocha, cy: 'readonly' } },
    },
];
