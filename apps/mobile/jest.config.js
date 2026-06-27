/**
 * Pure-logic tests run under ts-jest in a node environment. This avoids the
 * heavy React Native / jest-expo babel pipeline (and its monorepo ESM-transform
 * quirks) for tests that don't render components — fast and reliable.
 *
 * When you add component/render tests, create a second project here using the
 * `jest-expo` preset and scope it to `*.rn.test.tsx` files.
 */
/** @type {import('jest').Config} */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  rootDir: 'src',
  testMatch: ['**/__tests__/**/*.test.ts'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
  },
  transform: {
    '^.+\\.ts$': ['ts-jest', { tsconfig: '<rootDir>/../tsconfig.json', diagnostics: false }],
  },
};
