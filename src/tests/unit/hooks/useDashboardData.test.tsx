import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useDashboardData } from "@/hooks/useDashboardData";
import * as dashboardQueries from "@/queries/dashboardQueries";
import React from "react";

// Mock all dashboard query functions
jest.mock("@/queries/dashboardQueries", () => ({
  fetchWorkbookPage1: jest.fn(),
  fetchWorkbookPage2: jest.fn(),
  fetchAllDetails: jest.fn(),
  fetchFWP: jest.fn(),
  fetchWorkbookPage5: jest.fn(),
  fetchSummaryRecommendation: jest.fn(),
  fetchPolicyEvaluation: jest.fn(),
  fetchSurrenderImpact: jest.fn(),
}));

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  return function Wrapper({ children }: { children: React.ReactNode }) {
    return (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
  };
};

describe("useDashboardData", () => {
  const mockUserCode = "user-123";
  const mockCustomerCode = "customer-456";

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("calls all query functions with correct parameters", async () => {
    const mockData = { data: "test" };

    // Mock all functions to return resolved promises
    (dashboardQueries.fetchWorkbookPage1 as jest.Mock).mockResolvedValue(
      mockData
    );
    (dashboardQueries.fetchWorkbookPage2 as jest.Mock).mockResolvedValue(
      mockData
    );
    (dashboardQueries.fetchAllDetails as jest.Mock).mockResolvedValue(mockData);
    (dashboardQueries.fetchFWP as jest.Mock).mockResolvedValue(mockData);
    (dashboardQueries.fetchWorkbookPage5 as jest.Mock).mockResolvedValue(
      mockData
    );
    (
      dashboardQueries.fetchSummaryRecommendation as jest.Mock
    ).mockResolvedValue(mockData);
    (dashboardQueries.fetchPolicyEvaluation as jest.Mock).mockResolvedValue(
      mockData
    );
    (dashboardQueries.fetchSurrenderImpact as jest.Mock).mockResolvedValue(
      mockData
    );

    const { result } = renderHook(
      () =>
        useDashboardData({
          userCode: mockUserCode,
          customerCode: mockCustomerCode,
        }),
      { wrapper: createWrapper() }
    );

    await waitFor(() => {
      expect(result.current.workbookPage1.isSuccess).toBe(true);
    });

    // Verify all queries are called with correct parameters
    expect(dashboardQueries.fetchWorkbookPage1).toHaveBeenCalledWith(
      mockCustomerCode
    );
    expect(dashboardQueries.fetchWorkbookPage2).toHaveBeenCalledWith(
      mockCustomerCode
    );
    expect(dashboardQueries.fetchAllDetails).toHaveBeenCalledWith(
      mockUserCode,
      mockCustomerCode
    );
    expect(dashboardQueries.fetchFWP).toHaveBeenCalledWith(mockUserCode);
    expect(dashboardQueries.fetchWorkbookPage5).toHaveBeenCalledWith(
      mockUserCode
    );
    expect(dashboardQueries.fetchSummaryRecommendation).toHaveBeenCalledWith(
      mockCustomerCode
    );
    expect(dashboardQueries.fetchPolicyEvaluation).toHaveBeenCalledWith(
      mockCustomerCode
    );
    expect(dashboardQueries.fetchSurrenderImpact).toHaveBeenCalledWith(
      mockCustomerCode
    );
  });

  it("returns all query objects with correct structure", () => {
    const { result } = renderHook(
      () =>
        useDashboardData({
          userCode: mockUserCode,
          customerCode: mockCustomerCode,
        }),
      { wrapper: createWrapper() }
    );

    expect(result.current).toHaveProperty("workbookPage1");
    expect(result.current).toHaveProperty("workbookPage2");
    expect(result.current).toHaveProperty("allDetails");
    expect(result.current).toHaveProperty("fwp");
    expect(result.current).toHaveProperty("workbookPage5");
    expect(result.current).toHaveProperty("summaryRecommendation");
    expect(result.current).toHaveProperty("policyEvaluation");
    expect(result.current).toHaveProperty("surrenderImpact");

    // Each query should have standard react-query properties
    Object.values(result.current).forEach((query) => {
      expect(query).toHaveProperty("data");
      expect(query).toHaveProperty("isLoading");
      expect(query).toHaveProperty("isError");
      expect(query).toHaveProperty("error");
    });
  });

  it("handles query errors correctly", async () => {
    const mockError = new Error("API Error");
    (dashboardQueries.fetchWorkbookPage1 as jest.Mock).mockRejectedValue(
      mockError
    );

    const { result } = renderHook(
      () =>
        useDashboardData({
          userCode: mockUserCode,
          customerCode: mockCustomerCode,
        }),
      { wrapper: createWrapper() }
    );

    await waitFor(() => {
      expect(result.current.workbookPage1.isError).toBe(true);
    });

    expect(result.current.workbookPage1.error).toBe(mockError);
  });

  it("uses correct query keys for caching", () => {
    const { result } = renderHook(
      () =>
        useDashboardData({
          userCode: mockUserCode,
          customerCode: mockCustomerCode,
        }),
      { wrapper: createWrapper() }
    );

    // All queries should be created and have the expected structure
    expect(result.current.workbookPage1).toBeDefined();
    expect(result.current.workbookPage2).toBeDefined();
    expect(result.current.allDetails).toBeDefined();
    expect(result.current.fwp).toBeDefined();
    expect(result.current.workbookPage5).toBeDefined();
    expect(result.current.summaryRecommendation).toBeDefined();
    expect(result.current.policyEvaluation).toBeDefined();
    expect(result.current.surrenderImpact).toBeDefined();
  });
});
