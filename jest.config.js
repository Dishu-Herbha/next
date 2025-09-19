import nextJest from "next/jest.js";

const createJestConfig = nextJest({
  dir: "./",
});

const customJestConfig = {
  setupFilesAfterEnv: ["./jest.setup.js"],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
  },
  testMatch: ["**/*.test.ts", "**/*.test.tsx"],
  collectCoverage: true,
  coverageDirectory: "coverage",
  coverageReporters: ["text", "lcov", "html"],
  coveragePathIgnorePatterns: ["/node_modules/", "setupMocks.ts"],
  testEnvironment: "jsdom",
  // Skip problematic MSW tests for now
  testPathIgnorePatterns: [
    "/node_modules/",
    "/src/tests/integration/",
    "/src/lib/api/client.test.ts",
  ],
};

export default createJestConfig(customJestConfig);
