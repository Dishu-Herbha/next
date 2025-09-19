jest.mock("@/lib/config.client", () => ({
  env: {
    publicApiBase: "https://mockapi.com",
    envName: "test",
    enableAnalytics: false,
  },
  getRuntimeConfig: async () => ({
    authToken: "test-token",
  }),
}));

jest.mock("@/lib/config.server", () => ({
  getRuntimeConfig: async () => ({
    authToken: "test-token",
    userCode: "test-user",
    customerCode: "test-customer",
  }),
  setAuthToken: jest.fn(),
  setUserSession: jest.fn(),
  clearAuthToken: jest.fn(),
}));
