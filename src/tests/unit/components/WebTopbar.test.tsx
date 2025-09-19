import React from "react";
import { render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import WebTopbar from "@/app/dashboard/components/topbar/WebTopbar";
import { useUserStore } from "@/stores/userStore";

// Mock dependencies
jest.mock("@/stores/userStore");
jest.mock("@/hooks/useDashboardData");
jest.mock("next/image", () => {
  return function MockImage({ src, alt, ...props }: any) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} {...props} />;
  };
});
jest.mock("@/app/dashboard/components/topbar/MoneySign", () => ({
  MoneySign: ({ moneySign }: { moneySign: string }) => {
    // Import the actual MoneySignUtil to test error handling
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { MoneySignUtil } = require("@/utils/moneySignUtil");
    try {
      MoneySignUtil(moneySign);
      return <div data-testid="money-sign">{moneySign}</div>;
    } catch (error) {
      throw error;
    }
  },
}));

// Import the hook properly for mocking
import { useDashboardData } from "@/hooks/useDashboardData";

// Type the mocked functions
const mockUseUserStore = useUserStore as jest.MockedFunction<
  typeof useUserStore
>;
const mockUseDashboardData = useDashboardData as jest.MockedFunction<
  typeof useDashboardData
>;

// Test utilities
const createQueryWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return function QueryWrapper({ children }: { children: React.ReactNode }) {
    return (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
  };
};

const mockUserStoreCodes = (
  userCode: string | null,
  customerCode: string | null
) => {
  mockUseUserStore.mockImplementation((selector: any) => {
    const selectorString = selector.toString();
    if (selectorString.includes("userCode")) return userCode;
    if (selectorString.includes("customerCode")) return customerCode;
    return null;
  });
};

const mockDashboardData = (data: any) => {
  mockUseDashboardData.mockReturnValue({
    allDetails: {
      isLoading: false,
      isError: false,
      data,
    },
  });
};

describe("WebTopbar", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Default successful data mock
    mockDashboardData({
      customer: {
        first_name: "John",
        last_name: "Doe",
        money_sign: "Enlightened Whale",
      },
    });
  });

  describe("Loading States", () => {
    it("shows loading when data is being fetched", () => {
      mockUserStoreCodes("user-123", "customer-456");
      mockUseDashboardData.mockReturnValue({
        allDetails: {
          isLoading: true,
          isError: false,
          data: null,
        },
      });

      render(<WebTopbar />, { wrapper: createQueryWrapper() });

      expect(screen.getByText("Loading...")).toBeInTheDocument();
    });

    it("calls useDashboardData even with missing user codes", () => {
      mockUserStoreCodes(null, null);

      render(<WebTopbar />, { wrapper: createQueryWrapper() });

      expect(mockUseDashboardData).toHaveBeenCalledWith({
        userCode: null,
        customerCode: null,
      });
    });

    it("calls useDashboardData with partial codes", () => {
      mockUserStoreCodes("user-123", null);

      render(<WebTopbar />, { wrapper: createQueryWrapper() });

      expect(mockUseDashboardData).toHaveBeenCalledWith({
        userCode: "user-123",
        customerCode: null,
      });
    });
  });

  describe("Customer Data Display", () => {
    beforeEach(() => {
      mockUserStoreCodes("user-123", "customer-456");
    });

    it("displays complete customer information", () => {
      render(<WebTopbar />, { wrapper: createQueryWrapper() });

      expect(screen.getByText("John Doe")).toBeInTheDocument();
      expect(screen.getByTestId("money-sign")).toHaveTextContent(
        "Enlightened Whale"
      );
      expect(screen.getByAltText("Notifications")).toBeInTheDocument();
    });

    it("displays customer with partial names as-is", () => {
      mockDashboardData({
        customer: {
          first_name: "Jane",
          last_name: "",
          money_sign: "Far-sighted Eagle",
        },
      });

      render(<WebTopbar />, { wrapper: createQueryWrapper() });

      // The component displays "Jane " but testing library normalizes whitespace
      expect(screen.getByText("Jane")).toBeInTheDocument();
      expect(screen.getByTestId("money-sign")).toHaveTextContent(
        "Far-sighted Eagle"
      );
    });

    it("displays customer with empty first name", () => {
      mockDashboardData({
        customer: {
          first_name: "",
          last_name: "Smith",
          money_sign: "Tactical Tiger",
        },
      });

      render(<WebTopbar />, { wrapper: createQueryWrapper() });

      // The component displays " Smith" but testing library normalizes whitespace
      expect(screen.getByText("Smith")).toBeInTheDocument();
      expect(screen.getByTestId("money-sign")).toHaveTextContent(
        "Tactical Tiger"
      );
    });

    it("displays empty names as single space", () => {
      mockDashboardData({
        customer: {
          first_name: "",
          last_name: "",
          money_sign: "Persistent Horse",
        },
      });

      render(<WebTopbar />, { wrapper: createQueryWrapper() });

      // The component displays " " but testing library normalizes whitespace
      // We need to check that the span exists but is empty
      const nameSpan = screen.getByText((content, element) => {
        return (
          element?.tagName.toLowerCase() === "span" &&
          element?.textContent === " "
        );
      });
      expect(nameSpan).toBeInTheDocument();
      expect(screen.getByTestId("money-sign")).toHaveTextContent(
        "Persistent Horse"
      );
    });

    it("always renders money sign component", () => {
      mockDashboardData({
        customer: {
          first_name: "Alice",
          last_name: "Johnson",
          money_sign: "Enlightened Whale",
        },
      });

      render(<WebTopbar />, { wrapper: createQueryWrapper() });

      expect(screen.getByText("Alice Johnson")).toBeInTheDocument();
      // MoneySign component is always rendered
      expect(screen.getByTestId("money-sign")).toBeInTheDocument();
      expect(screen.getByTestId("money-sign")).toHaveTextContent(
        "Enlightened Whale"
      );
    });

    it("throws error when money sign is invalid", () => {
      mockDashboardData({
        customer: {
          first_name: "Bob",
          last_name: "Wilson",
          money_sign: "Invalid Sign",
        },
      });

      // The MoneySignUtil will throw an error for unknown money signs
      expect(() => {
        render(<WebTopbar />, { wrapper: createQueryWrapper() });
      }).toThrow("Unknown money sign: Invalid Sign");
    });

    it("uses userStore selectors correctly", () => {
      mockUserStoreCodes("selector-user", "selector-customer");

      render(<WebTopbar />, { wrapper: createQueryWrapper() });

      // Verify that the selectors were called
      expect(mockUseUserStore).toHaveBeenCalledWith(expect.any(Function));

      // Verify the hook was called with the correct parameters
      expect(mockUseDashboardData).toHaveBeenCalledWith({
        userCode: "selector-user",
        customerCode: "selector-customer",
      });
    });

    it("renders component with different user codes", () => {
      // Test with different combinations of user codes
      mockUserStoreCodes("different-user", "different-customer");
      mockDashboardData({
        customer: {
          first_name: "Different",
          last_name: "User",
          money_sign: "Vigilant Turtle",
        },
      });

      render(<WebTopbar />, { wrapper: createQueryWrapper() });

      expect(screen.getByText("Different User")).toBeInTheDocument();
      expect(screen.getByTestId("money-sign")).toHaveTextContent(
        "Vigilant Turtle"
      );
      expect(mockUseDashboardData).toHaveBeenCalledWith({
        userCode: "different-user",
        customerCode: "different-customer",
      });
    });
  });

  describe("Error States", () => {
    beforeEach(() => {
      mockUserStoreCodes("user-123", "customer-456");
    });

    it("shows error when query fails", () => {
      mockUseDashboardData.mockReturnValue({
        allDetails: {
          isLoading: false,
          isError: true,
          error: new Error("API Error"),
          data: null,
        },
      });

      render(<WebTopbar />, { wrapper: createQueryWrapper() });

      expect(screen.getByText(/Error.*API Error/)).toBeInTheDocument();
    });

    it("shows error when data is null", () => {
      mockUseDashboardData.mockReturnValue({
        allDetails: {
          isLoading: false,
          isError: false,
          data: null,
        },
      });

      render(<WebTopbar />, { wrapper: createQueryWrapper() });

      expect(screen.getByText(/No data found/)).toBeInTheDocument();
    });

    it("component expects valid customer data structure", () => {
      // This test documents that the component expects a specific data structure
      // and will throw if customer property is missing
      mockDashboardData({});

      // We expect this to throw because the component accesses data.customer.first_name
      // without null checking
      expect(() => {
        render(<WebTopbar />, { wrapper: createQueryWrapper() });
      }).toThrow("Cannot read properties of undefined (reading 'first_name')");
    });
  });

  describe("Component Structure", () => {
    beforeEach(() => {
      mockUserStoreCodes("user-123", "customer-456");
    });

    it("renders header element with correct styling", () => {
      render(<WebTopbar />, { wrapper: createQueryWrapper() });

      const header = screen.getByRole("banner");
      expect(header).toHaveClass(
        "w-full",
        "px-9",
        "py-4",
        "bg-white",
        "shadow-sm"
      );
    });

    it("always renders notification icon", () => {
      render(<WebTopbar />, { wrapper: createQueryWrapper() });

      const notificationIcon = screen.getByAltText("Notifications");
      expect(notificationIcon).toBeInTheDocument();
      expect(notificationIcon).toHaveAttribute(
        "src",
        "/icons/notification-black.svg"
      );
      expect(notificationIcon).toHaveAttribute("width", "24");
      expect(notificationIcon).toHaveAttribute("height", "24");
    });

    it("maintains consistent layout structure", () => {
      render(<WebTopbar />, { wrapper: createQueryWrapper() });

      // Check for main layout containers
      const header = screen.getByRole("banner");
      const leftSection = header.querySelector(".flex.items-center.gap-4");
      const rightSection = header.querySelector(".flex.items-center");

      expect(leftSection).toBeInTheDocument();
      expect(rightSection).toBeInTheDocument();
    });
  });

  describe("Data Integration", () => {
    it("calls useDashboardData with correct parameters", () => {
      mockUserStoreCodes("test-user", "test-customer");

      render(<WebTopbar />, { wrapper: createQueryWrapper() });

      expect(mockUseDashboardData).toHaveBeenCalledWith({
        userCode: "test-user",
        customerCode: "test-customer",
      });
    });

    it("calls useDashboardData even when codes are missing", () => {
      mockUserStoreCodes(null, null);

      render(<WebTopbar />, { wrapper: createQueryWrapper() });

      expect(mockUseDashboardData).toHaveBeenCalledWith({
        userCode: null,
        customerCode: null,
      });
    });
  });

  describe("Accessibility", () => {
    beforeEach(() => {
      mockUserStoreCodes("user-123", "customer-456");
    });

    it("has proper semantic structure", () => {
      render(<WebTopbar />, { wrapper: createQueryWrapper() });

      expect(screen.getByRole("banner")).toBeInTheDocument();
    });

    it("provides alt text for images", () => {
      render(<WebTopbar />, { wrapper: createQueryWrapper() });

      const notificationIcon = screen.getByAltText("Notifications");
      expect(notificationIcon).toBeInTheDocument();
    });

    it("has readable text content", () => {
      render(<WebTopbar />, { wrapper: createQueryWrapper() });

      const customerName = screen.getByText("John Doe");
      expect(customerName).toBeInTheDocument();
      expect(customerName).toBeVisible();
    });
  });
});
