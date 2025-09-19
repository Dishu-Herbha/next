import { getQueryStatus } from "@/utils/queryStatus";

describe("queryStatus", () => {
  it("returns loading status for loading query", () => {
    const queries = {
      query1: {
        isLoading: true,
        isError: false,
        data: null,
        error: null,
      } as any,
    };

    const status = getQueryStatus(queries);

    expect(status).toEqual({
      isLoading: true,
      isError: false,
      error: undefined,
    });
  });

  it("returns error status for error query with blocking key", () => {
    const queries = {
      criticalQuery: {
        isLoading: false,
        isError: true,
        data: null,
        error: new Error("Test error"),
      } as any,
      normalQuery: {
        isLoading: false,
        isError: false,
        data: { test: "data" },
        error: null,
      } as any,
    };

    const status = getQueryStatus(queries, ["criticalQuery"]);

    expect(status).toEqual({
      isLoading: false,
      isError: true,
      error: new Error("Test error"),
    });
  });

  it("returns success status for successful queries", () => {
    const queries = {
      query1: {
        isLoading: false,
        isError: false,
        data: { test: "data" },
        error: null,
      } as any,
      query2: {
        isLoading: false,
        isError: false,
        data: { more: "data" },
        error: null,
      } as any,
    };

    const status = getQueryStatus(queries);

    expect(status).toEqual({
      isLoading: false,
      isError: false,
      error: undefined,
    });
  });

  it("ignores non-blocking errors", () => {
    const queries = {
      nonCriticalQuery: {
        isLoading: false,
        isError: true,
        data: null,
        error: new Error("Non-critical error"),
      } as any,
      goodQuery: {
        isLoading: false,
        isError: false,
        data: { test: "data" },
        error: null,
      } as any,
    };

    // Don't include nonCriticalQuery in blocking keys
    const status = getQueryStatus(queries, ["someOtherKey"]);

    expect(status).toEqual({
      isLoading: false,
      isError: false,
      error: undefined,
    });
  });

  it("handles empty queries object", () => {
    const queries = {};

    const status = getQueryStatus(queries);

    expect(status).toEqual({
      isLoading: false,
      isError: false,
      error: undefined,
    });
  });

  it("handles mixed loading and error states", () => {
    const queries = {
      loadingQuery: {
        isLoading: true,
        isError: false,
        data: null,
        error: null,
      } as any,
      errorQuery: {
        isLoading: false,
        isError: true,
        data: null,
        error: new Error("Error"),
      } as any,
    };

    const status = getQueryStatus(queries, ["errorQuery"]);

    expect(status).toEqual({
      isLoading: true,
      isError: true,
      error: new Error("Error"),
    });
  });
});
