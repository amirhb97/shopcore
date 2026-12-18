export default {
  testEnvironment: 'node',

  transform: {},

  testMatch: [
    '<rootDir>/src/**/*.test.js',
  ],

  collectCoverageFrom: [
    'src/**/*.js',
    '!src/server.js',
    '!src/config/**',
    '!src/**/*.routes.js',
    '!src/**/*.test.js',
  ],

  coverageDirectory: 'coverage',

  verbose: true,
};
