import "@testing-library/jest-dom";

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

jest.mock("./src/lib/config.client", () => ({
  env: {
    publicApiBase: "http://localhost:3000",
    envName: "test",
    enableAnalytics: false,
  },
}));

jest.mock("./src/lib/config.server", () => ({
  getRuntimeConfig: async () => ({
    authToken: "mock-token",
    userCode: "test-user",
    customerCode: "test-customer",
  }),
  setAuthToken: jest.fn(),
  setUserSession: jest.fn(),
  clearAuthToken: jest.fn(),
}));

// Mock fetch globally for tests that need it
global.fetch = jest.fn();
