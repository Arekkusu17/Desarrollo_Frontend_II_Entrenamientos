import js from '@eslint/js';
import globals from 'globals';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';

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
        plugins: { react, 'react-hooks': reactHooks },
        languageOptions: { globals: globals.browser },
        rules: {
            'react/jsx-no-undef': 'error',
            'react/jsx-uses-vars': 'error',
            'react-hooks/rules-of-hooks': 'error',
            'react-hooks/exhaustive-deps': 'error',
        },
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
