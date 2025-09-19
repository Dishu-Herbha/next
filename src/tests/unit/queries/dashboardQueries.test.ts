import {
  fetchWorkbookPage1,
  fetchWorkbookPage2,
  fetchAllDetails,
  fetchFWP,
  fetchWorkbookPage5,
  fetchSummaryRecommendation,
  fetchPolicyEvaluation,
  fetchSurrenderImpact,
} from "@/queries/dashboardQueries";

// Mock fetch globally
global.fetch = jest.fn();

describe("Dashboard Queries", () => {
  const mockFetch = fetch as jest.MockedFunction<typeof fetch>;

  beforeEach(() => {
    mockFetch.mockClear();
  });

  describe("fetchWorkbookPage1", () => {
    it("fetches workbook page 1 successfully", async () => {
      const mockData = { page: 1, data: "test" };
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockData,
      } as Response);

      const result = await fetchWorkbookPage1("user-123");

      expect(mockFetch).toHaveBeenCalledWith(
        "/api/dashboard/workbookPage1?user_code=user-123"
      );
      expect(result).toEqual(mockData);
    });

    it("throws error when request fails", async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 404,
      } as Response);

      await expect(fetchWorkbookPage1("user-123")).rejects.toThrow(
        "Failed to fetch workbook page 1"
      );
    });
  });

  describe("fetchWorkbookPage2", () => {
    it("fetches workbook page 2 successfully", async () => {
      const mockData = { page: 2, data: "test" };
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockData,
      } as Response);

      const result = await fetchWorkbookPage2("user-123");

      expect(mockFetch).toHaveBeenCalledWith(
        "/api/dashboard/workbookPage2?user_code=user-123"
      );
      expect(result).toEqual(mockData);
    });

    it("throws error when request fails", async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 500,
      } as Response);

      await expect(fetchWorkbookPage2("user-123")).rejects.toThrow(
        "Failed to fetch workbook page 2"
      );
    });
  });

  describe("fetchAllDetails", () => {
    it("fetches all details successfully", async () => {
      const mockData = { customer: "details" };
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockData,
      } as Response);

      const result = await fetchAllDetails("user-123", "customer-456");

      expect(mockFetch).toHaveBeenCalledWith(
        "/api/dashboard/customerAllDetails?user_code=user-123&customer_code=customer-456"
      );
      expect(result).toEqual(mockData);
    });

    it("throws error when request fails", async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 403,
      } as Response);

      await expect(fetchAllDetails("user-123", "customer-456")).rejects.toThrow(
        "Failed to fetch customer all details"
      );
    });
  });

  describe("fetchFWP", () => {
    it("fetches FWP data successfully", async () => {
      const mockData = { fwp: "data" };
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockData,
      } as Response);

      const result = await fetchFWP("customer-456");

      expect(mockFetch).toHaveBeenCalledWith(
        "/api/dashboard/eosWorkbookFwp?customer_code=customer-456&is_for_fwp=false"
      );
      expect(result).toEqual(mockData);
    });

    it("throws error when request fails", async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 400,
      } as Response);

      await expect(fetchFWP("customer-456")).rejects.toThrow(
        "Failed to fetch FWP data"
      );
    });
  });

  describe("fetchWorkbookPage5", () => {
    it("fetches workbook page 5 successfully", async () => {
      const mockData = { page: 5, data: "test" };
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockData,
      } as Response);

      const result = await fetchWorkbookPage5("user-123");

      expect(mockFetch).toHaveBeenCalledWith(
        "/api/dashboard/workbookPage5?user_code=user-123"
      );
      expect(result).toEqual(mockData);
    });

    it("throws error when request fails", async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 500,
      } as Response);

      await expect(fetchWorkbookPage5("user-123")).rejects.toThrow(
        "Failed to fetch workbook page 5"
      );
    });
  });

  describe("fetchSummaryRecommendation", () => {
    it("fetches summary recommendation successfully", async () => {
      const mockData = { recommendation: "data" };
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockData,
      } as Response);

      const result = await fetchSummaryRecommendation("customer-456");

      expect(mockFetch).toHaveBeenCalledWith(
        "/api/dashboard/workbookSummaryRecommendation?customer_code=customer-456"
      );
      expect(result).toEqual(mockData);
    });

    it("throws error when request fails", async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 500,
      } as Response);

      await expect(fetchSummaryRecommendation("customer-456")).rejects.toThrow(
        "Failed to fetch summary recommendation"
      );
    });
  });

  describe("fetchPolicyEvaluation", () => {
    it("fetches policy evaluation successfully", async () => {
      const mockData = { policy: "evaluation" };
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockData,
      } as Response);

      const result = await fetchPolicyEvaluation("customer-456");

      expect(mockFetch).toHaveBeenCalledWith(
        "/api/dashboard/policyEvaluation?customer_code=customer-456"
      );
      expect(result).toEqual(mockData);
    });

    it("throws error when request fails", async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 500,
      } as Response);

      await expect(fetchPolicyEvaluation("customer-456")).rejects.toThrow(
        "Failed to fetch policy evaluation"
      );
    });
  });

  describe("fetchSurrenderImpact", () => {
    it("fetches surrender impact successfully", async () => {
      const mockData = { impact: "data" };
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockData,
      } as Response);

      const result = await fetchSurrenderImpact("customer-456");

      expect(mockFetch).toHaveBeenCalledWith(
        "/api/dashboard/surrenderImpact?customer_code=customer-456"
      );
      expect(result).toEqual(mockData);
    });

    it("throws error when request fails", async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 500,
      } as Response);

      await expect(fetchSurrenderImpact("customer-456")).rejects.toThrow(
        "Failed to fetch surrender impact"
      );
    });
  });

  describe("Network error handling", () => {
    it("handles network errors gracefully", async () => {
      mockFetch.mockRejectedValueOnce(new Error("Network error"));

      await expect(fetchWorkbookPage1("user-123")).rejects.toThrow(
        "Network error"
      );
    });

    it("handles JSON parsing errors", async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => {
          throw new Error("Invalid JSON");
        },
      } as Response);

      await expect(fetchWorkbookPage1("user-123")).rejects.toThrow(
        "Invalid JSON"
      );
    });

    it("handles all query functions with network errors", async () => {
      const networkError = new Error("Network error");

      // Test all functions handle network errors
      mockFetch.mockRejectedValue(networkError);

      await expect(fetchWorkbookPage2("user-123")).rejects.toThrow(
        "Network error"
      );
      await expect(fetchAllDetails("user-123", "customer-456")).rejects.toThrow(
        "Network error"
      );
      await expect(fetchFWP("customer-456")).rejects.toThrow("Network error");
      await expect(fetchWorkbookPage5("user-123")).rejects.toThrow(
        "Network error"
      );
      await expect(fetchSummaryRecommendation("customer-456")).rejects.toThrow(
        "Network error"
      );
      await expect(fetchPolicyEvaluation("customer-456")).rejects.toThrow(
        "Network error"
      );
      await expect(fetchSurrenderImpact("customer-456")).rejects.toThrow(
        "Network error"
      );
    });
  });
});
