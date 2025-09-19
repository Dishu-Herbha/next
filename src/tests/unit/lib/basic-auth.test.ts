import {
  generateBasicAuth,
  getBasicAuthCredentials,
  getBasicAuthHeader,
} from "@/lib/basic-auth";

describe("Basic Auth Utilities", () => {
  describe("generateBasicAuth", () => {
    it("should generate correct Basic Auth header", () => {
      const result = generateBasicAuth("testuser", "testpass");

      // "testuser:testpass" in base64 is "dGVzdHVzZXI6dGVzdHBhc3M="
      expect(result).toBe("Basic dGVzdHVzZXI6dGVzdHBhc3M=");
    });

    it("should handle special characters in credentials", () => {
      const result = generateBasicAuth("user@domain.com", "p@ssw0rd!");

      // Verify it's a valid Basic auth format
      expect(result).toMatch(/^Basic [A-Za-z0-9+/]+=*$/);

      // Decode and verify
      const encoded = result.replace("Basic ", "");
      const decoded = Buffer.from(encoded, "base64").toString("utf-8");
      expect(decoded).toBe("user@domain.com:p@ssw0rd!");
    });
  });

  describe("getBasicAuthCredentials", () => {
    const originalEnv = process.env;

    beforeEach(() => {
      jest.resetModules();
      process.env = { ...originalEnv };
    });

    afterAll(() => {
      process.env = originalEnv;
    });

    it("should return credentials when environment variables are set", () => {
      process.env.EOS_BASIC_AUTH_USERNAME = "testuser";
      process.env.EOS_BASIC_AUTH_PASSWORD = "testpass";

      const result = getBasicAuthCredentials();

      expect(result).toEqual({
        username: "testuser",
        password: process.env.TEST_USER_PASSWORD,
      });
    });

    it("should return null when username is missing", () => {
      process.env.EOS_BASIC_AUTH_PASSWORD = "testpass";
      delete process.env.EOS_BASIC_AUTH_USERNAME;

      const consoleSpy = jest.spyOn(console, "warn").mockImplementation();
      const result = getBasicAuthCredentials();

      expect(result).toBeNull();
      expect(consoleSpy).toHaveBeenCalledWith(
        "Basic Auth credentials not configured in environment variables"
      );

      consoleSpy.mockRestore();
    });

    it("should return null when password is missing", () => {
      process.env.EOS_BASIC_AUTH_USERNAME = "testuser";
      delete process.env.EOS_BASIC_AUTH_PASSWORD;

      const consoleSpy = jest.spyOn(console, "warn").mockImplementation();
      const result = getBasicAuthCredentials();

      expect(result).toBeNull();
      expect(consoleSpy).toHaveBeenCalled();

      consoleSpy.mockRestore();
    });
  });

  describe("getBasicAuthHeader", () => {
    const originalEnv = process.env;

    beforeEach(() => {
      jest.resetModules();
      process.env = { ...originalEnv };
    });

    afterAll(() => {
      process.env = originalEnv;
    });

    it("should return Basic Auth header when credentials are available", () => {
      process.env.EOS_BASIC_AUTH_USERNAME = "testuser";
      process.env.EOS_BASIC_AUTH_PASSWORD = "testpass";

      const result = getBasicAuthHeader();

      expect(result).toBe("Basic dGVzdHVzZXI6dGVzdHBhc3M=");
    });

    it("should return null when credentials are not available", () => {
      delete process.env.EOS_BASIC_AUTH_USERNAME;
      delete process.env.EOS_BASIC_AUTH_PASSWORD;

      const consoleSpy = jest.spyOn(console, "warn").mockImplementation();
      const result = getBasicAuthHeader();

      expect(result).toBeNull();
      consoleSpy.mockRestore();
    });
  });
});
