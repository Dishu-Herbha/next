import { parseApiError } from "@/utils/parseApiError";
import { apiFetch } from "./client";
import { server } from "@/mocks/server";
import {
  mockJsonResponse,
  mockErrorResponse,
  mockNonJsonError,
} from "@/testUtils/apiMocks";
import { http, HttpResponse } from "msw";

const endpoint = "/test-endpoint";
const fullUrl = "https://mockapi.com/test-endpoint";

beforeAll(() => {
  jest.spyOn(console, "warn").mockImplementation(() => {});
  jest.spyOn(console, "error").mockImplementation(() => {});
});

describe("apiFetch (generic)", () => {
  it("returns response on success", async () => {
    server.use(mockJsonResponse(fullUrl, { data: "ok" }));
    const res = await apiFetch(endpoint);
    expect(res).toEqual({ data: "ok" });
  });
  it("retries and throws after max retries", async () => {
    server.use(mockErrorResponse(fullUrl, 500));

    try {
      await apiFetch(endpoint, { retries: 2, retryDelayMs: 10 });
    } catch (err) {
      const parsed = parseApiError(err);
      expect(parsed.message).toMatch(
        /Request failed|Failed to fetch|Network error|Unknown error/
      );
      expect(parsed.code).toBe(500);
      expect(parsed.url).toBe(fullUrl); // ✅ this now works
    }
  });

  it("returns fallback if provided", async () => {
    server.use(mockErrorResponse(fullUrl, 500));
    const res = await apiFetch(endpoint, {
      fallback: { data: "fallback" },
      retries: 1,
      retryDelayMs: 10,
    });
    expect(res).toEqual({ data: "fallback" });
  });
  it("handles non-JSON error", async () => {
    server.use(mockNonJsonError(fullUrl));
    try {
      await apiFetch(endpoint);
    } catch (err) {
      const parsed = parseApiError(err);
      expect(parsed).toEqual(
        expect.objectContaining({
          code: 500,
          message: expect.stringMatching(
            /Request failed|Network error|Unknown error|Failed to fetch/
          ),
          url: fullUrl,
        })
      );
    }
  });

  it("logs structured fallback error when fallback is used", async () => {
    const warnSpy = jest.spyOn(console, "warn").mockImplementation(() => {});
    const errSpy = jest.spyOn(console, "error").mockImplementation(() => {});

    server.use(http.get(fullUrl, () => HttpResponse.error()));

    const fallback = { data: "fallback" };
    const res = await apiFetch(endpoint, {
      fallback,
      retries: 1,
      retryDelayMs: 10,
    });

    expect(res).toEqual(fallback);
    expect(warnSpy).toHaveBeenCalledWith("Using fallback data for", endpoint);
    expect(warnSpy).toHaveBeenCalledWith(
      "Fallback error (JSON):",
      expect.stringMatching(/"fallbackUsed":true/)
    );

    warnSpy.mockRestore();
    errSpy.mockRestore();
  });
});
