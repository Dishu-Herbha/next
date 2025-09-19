import { apiFetch } from "@/lib/api/client";
import { server } from "@/mocks/server";
import { http, HttpResponse } from "msw";

describe("Dashboard API Integration", () => {
  const baseUrl = "http://localhost:3000/api/dashboard";

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("Workbook endpoints", () => {
    it("integrates workbook page 1 API call", async () => {
      const mockResponse = {
        page: 1,
        data: { workbook: "page1" },
        timestamp: new Date().toISOString(),
      };

      server.use(
        http.get(`${baseUrl}/workbookPage1`, () => {
          return HttpResponse.json(mockResponse);
        })
      );

      const result = await apiFetch(
        "/api/dashboard/workbookPage1?user_code=test-user"
      );
      expect(result).toEqual(mockResponse);
    });

    it("integrates workbook page 2 API call", async () => {
      const mockResponse = {
        page: 2,
        data: { workbook: "page2" },
        timestamp: new Date().toISOString(),
      };

      server.use(
        http.get(`${baseUrl}/workbookPage2`, () => {
          return HttpResponse.json(mockResponse);
        })
      );

      const result = await apiFetch(
        "/api/dashboard/workbookPage2?user_code=test-user"
      );
      expect(result).toEqual(mockResponse);
    });

    it("integrates workbook page 5 API call", async () => {
      const mockResponse = {
        page: 5,
        data: { workbook: "page5" },
        timestamp: new Date().toISOString(),
      };

      server.use(
        http.get(`${baseUrl}/workbookPage5`, () => {
          return HttpResponse.json(mockResponse);
        })
      );

      const result = await apiFetch(
        "/api/dashboard/workbookPage5?user_code=test-user"
      );
      expect(result).toEqual(mockResponse);
    });
  });

  describe("Customer endpoints", () => {
    it("integrates customer all details API call", async () => {
      const mockResponse = {
        customer: {
          id: "customer-123",
          name: "John Doe",
          details: { profile: "complete" },
        },
      };

      server.use(
        http.get(`${baseUrl}/customerAllDetails`, () => {
          return HttpResponse.json(mockResponse);
        })
      );

      const result = await apiFetch(
        "/api/dashboard/customerAllDetails?user_code=test-user&customer_code=test-customer"
      );
      expect(result).toEqual(mockResponse);
    });

    it("integrates policy evaluation API call", async () => {
      const mockResponse = {
        evaluation: {
          score: 85,
          status: "approved",
          recommendations: ["increase coverage"],
        },
      };

      server.use(
        http.get(`${baseUrl}/policyEvaluation`, () => {
          return HttpResponse.json(mockResponse);
        })
      );

      const result = await apiFetch(
        "/api/dashboard/policyEvaluation?customer_code=test-customer"
      );
      expect(result).toEqual(mockResponse);
    });
  });

  describe("Financial endpoints", () => {
    it("integrates FWP API call", async () => {
      const mockResponse = {
        fwp: {
          totalValue: 100000,
          projections: [{ year: 2024, value: 105000 }],
        },
      };

      server.use(
        http.get(`${baseUrl}/eosWorkbookFwp`, () => {
          return HttpResponse.json(mockResponse);
        })
      );

      const result = await apiFetch(
        "/api/dashboard/eosWorkbookFwp?customer_code=test-customer&is_for_fwp=false"
      );
      expect(result).toEqual(mockResponse);
    });

    it("integrates summary recommendation API call", async () => {
      const mockResponse = {
        summary: {
          totalRecommendations: 3,
          priority: "high",
          actions: ["review portfolio", "adjust allocation"],
        },
      };

      server.use(
        http.get(`${baseUrl}/workbookSummaryRecommendation`, () => {
          return HttpResponse.json(mockResponse);
        })
      );

      const result = await apiFetch(
        "/api/dashboard/workbookSummaryRecommendation?customer_code=test-customer"
      );
      expect(result).toEqual(mockResponse);
    });

    it("integrates surrender impact API call", async () => {
      const mockResponse = {
        impact: {
          currentValue: 50000,
          surrenderValue: 45000,
          penalty: 5000,
        },
      };

      server.use(
        http.get(`${baseUrl}/surrenderImpact`, () => {
          return HttpResponse.json(mockResponse);
        })
      );

      const result = await apiFetch(
        "/api/dashboard/surrenderImpact?customer_code=test-customer"
      );
      expect(result).toEqual(mockResponse);
    });
  });

  describe("Error handling integration", () => {
    it("handles 404 errors correctly", async () => {
      server.use(
        http.get(`${baseUrl}/workbookPage1`, () => {
          return new HttpResponse(null, { status: 404 });
        })
      );

      await expect(
        apiFetch("/api/dashboard/workbookPage1?user_code=test-user")
      ).rejects.toThrow();
    });

    it("handles 500 errors with fallback", async () => {
      const fallbackData = { fallback: true };

      server.use(
        http.get(`${baseUrl}/workbookPage1`, () => {
          return new HttpResponse(null, { status: 500 });
        })
      );

      const result = await apiFetch(
        "/api/dashboard/workbookPage1?user_code=test-user",
        {
          fallback: fallbackData,
        }
      );

      expect(result).toEqual(fallbackData);
    });

    it("handles authentication errors", async () => {
      server.use(
        http.get(`${baseUrl}/customerAllDetails`, () => {
          return HttpResponse.json(
            { message: "Unauthorized" },
            { status: 401 }
          );
        })
      );

      await expect(
        apiFetch(
          "/api/dashboard/customerAllDetails?user_code=test-user&customer_code=test-customer"
        )
      ).rejects.toThrow();
    });
  });

  describe("Request headers integration", () => {
    it("includes correct headers in requests", async () => {
      let capturedHeaders: Headers | undefined;

      server.use(
        http.get(`${baseUrl}/workbookPage1`, ({ request }) => {
          capturedHeaders = request.headers;
          return HttpResponse.json({ success: true });
        })
      );

      await apiFetch("/api/dashboard/workbookPage1?user_code=test-user");

      expect(capturedHeaders?.get("Content-Type")).toBe("application/json");
      expect(capturedHeaders?.get("origin")).toBe(
        "https://newuat.eos.onefin.app"
      );
      expect(capturedHeaders?.get("Authorization")).toContain("Bearer");
    });
  });
});
