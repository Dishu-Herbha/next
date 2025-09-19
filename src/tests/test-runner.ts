/**
 * Test Runner Utility
 *
 * This file provides utilities for running and organizing tests
 */

export const testCategories = {
  UNIT: "unit",
  INTEGRATION: "integration",
  E2E: "e2e",
} as const;

export const testPriorities = {
  HIGH: "high",
  MEDIUM: "medium",
  LOW: "low",
} as const;

export interface TestMetadata {
  category: keyof typeof testCategories;
  priority: keyof typeof testPriorities;
  description: string;
  tags?: string[];
}

/**
 * Test suite summary for documentation and reporting
 */
export const testSuiteSummary = {
  totalTests: {
    unit: 8,
    integration: 1,
    e2e: 2,
  },
  coverage: {
    components: ["FbsScoreBar", "LegendItem"],
    hooks: ["useDashboardData"],
    stores: ["userStore"],
    utils: ["parseApiError", "MoneySignUtil"],
    api: ["client", "dashboardQueries"],
    pages: ["dashboard"],
  },
  testFiles: [
    "src/tests/unit/components/FbsScoreBar.test.tsx",
    "src/tests/unit/components/LegendItem.test.tsx",
    "src/tests/unit/hooks/useDashboardData.test.ts",
    "src/tests/unit/stores/userStore.test.ts",
    "src/tests/unit/queries/dashboardQueries.test.ts",
    "src/tests/unit/utils/moneySignUtil.test.ts",
    "src/tests/integration/api/dashboard.test.ts",
    "e2e/dashboard.spec.ts",
    "e2e/api.spec.ts",
  ],
};

/**
 * Validates test environment setup
 */
export const validateTestEnvironment = () => {
  const requiredEnvVars = ["NODE_ENV"];

  const missing = requiredEnvVars.filter((envVar) => !process.env[envVar]);

  if (missing.length > 0) {
    console.warn(`Missing environment variables: ${missing.join(", ")}`);
  }

  return missing.length === 0;
};

/**
 * Test utilities for common test patterns
 */
export const testUtils = {
  /**
   * Creates a mock user for testing
   */
  createMockUser: () => ({
    userCode: "test-user-123",
    customerCode: "test-customer-456",
  }),

  /**
   * Creates mock API response
   */
  createMockApiResponse: (data: any) => ({
    data,
    status: 200,
    timestamp: new Date().toISOString(),
  }),

  /**
   * Creates mock error response
   */
  createMockErrorResponse: (message: string, code: number = 500) => ({
    error: {
      message,
      code,
    },
    status: code,
    timestamp: new Date().toISOString(),
  }),
};
