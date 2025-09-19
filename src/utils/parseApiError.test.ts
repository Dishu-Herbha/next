// tests/utils/parseApiError.test.ts
import { parseApiError } from "@/utils/parseApiError";

describe("parseApiError", () => {
  it("parses JSON error string", () => {
    const err = JSON.stringify({
      code: 401,
      message: "Unauthorized",
      url: "/api",
    });
    const result = parseApiError(err);
    expect(result).toEqual({ code: 401, message: "Unauthorized", url: "/api" });
  });

  it("handles plain string error", () => {
    const result = parseApiError("Something went wrong");
    expect(result).toEqual({ code: 500, message: "Something went wrong" });
  });

  it("handles Error instance with JSON message", () => {
    const error = new Error(
      JSON.stringify({ code: 404, message: "Not Found" })
    );
    const result = parseApiError(error);
    expect(result).toEqual({ code: 404, message: "Not Found" });
  });

  it("handles Error instance with non-JSON message", () => {
    const error = new Error("Internal Error");
    const result = parseApiError(error);
    expect(result).toEqual({ code: 500, message: "Internal Error" });
  });

  it("adds fallbackUsed flag when option is set", () => {
    const error = new Error("fallback triggered");
    const result = parseApiError(error, { fallbackUsed: true });
    expect(result.fallbackUsed).toBe(true);
  });

  it("logs parsed error if log option is true", () => {
    const consoleSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});
    const error = new Error("log this");
    parseApiError(error, { log: true });
    expect(consoleSpy).toHaveBeenCalledWith("[Parsed API Error]", {
      code: 500,
      message: "log this",
    });
    consoleSpy.mockRestore();
  });

  it("handles object that matches ParsedError interface", () => {
    const errorObj = {
      code: 404,
      message: "Not found",
      url: "/api/test",
    };
    const result = parseApiError(errorObj);
    expect(result).toEqual({
      code: 404,
      message: "Not found",
      url: "/api/test",
    });
  });

  it("handles object with partial ParsedError properties", () => {
    const errorObj = {
      message: "Partial error",
      someOtherProp: "ignored",
    };
    const result = parseApiError(errorObj);
    expect(result).toEqual({
      code: 500,
      message: "Partial error",
      someOtherProp: "ignored",
    });
  });

  it("handles unknown error types", () => {
    const result = parseApiError(123);
    expect(result).toEqual({
      code: 500,
      message: "Unknown error",
    });
  });

  it("handles null and undefined errors", () => {
    const nullResult = parseApiError(null);
    expect(nullResult).toEqual({
      code: 500,
      message: "Unknown error",
    });

    const undefinedResult = parseApiError(undefined);
    expect(undefinedResult).toEqual({
      code: 500,
      message: "Unknown error",
    });
  });
});
