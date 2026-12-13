export default {
    testEnvironment: '<rootDir>/tests/environment.cjs',
    testEnvironmentOptions: {
        url: 'http://localhost/',
        customExportConditions: ['node', 'node-addons'],
    },
    extensionsToTreatAsEsm: ['.jsx'],
    transform: {
        '^.+\\.jsx$': ['babel-jest', {
            presets: [['@babel/preset-react', { runtime: 'automatic' }]],
        }],
    },
    setupFilesAfterEnv: ['<rootDir>/tests/setup.js'],
    collectCoverageFrom: ['src/**/*.{js,jsx}', '!src/main.jsx', '!src/mocks/browser.js'],
    coverageReporters: ['text', 'lcov'],
    coverageThreshold: {
        global: { statements: 90, functions: 90, lines: 90 },
    },
};
