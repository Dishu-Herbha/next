// Setup for Node.js environment tests (API integration tests)
const { server } = require("./src/mocks/server");
const { fetch, Request, Response } = require("undici");

// Polyfill fetch for Node.js environment
global.fetch = fetch;
global.Request = Request;
global.Response = Response;

// Setup MSW
beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

// Mock config modules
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
  }),
  setAuthToken: jest.fn(),
}));
