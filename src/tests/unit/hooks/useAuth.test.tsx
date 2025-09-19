import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  useRequestOtp,
  useValidateOtp,
  useTokenLogin,
  useLogout,
  useAuthCheck,
} from "@/hooks/useAuth";
import { useUserStore } from "@/stores/userStore";
// import { server } from "@/mocks/server";

// Mock the user store
jest.mock("@/stores/userStore", () => ({
  useUserStore: {
    getState: jest.fn(),
  },
}));

// Mock next/navigation
jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: jest.fn(),
  }),
}));

// Create a wrapper with QueryClient
const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });

  const QueryWrapper = ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
  QueryWrapper.displayName = "QueryWrapper";
  return QueryWrapper;
};

describe("useAuth Hooks", () => {
  const mockGetState = useUserStore.getState as jest.MockedFunction<
    typeof useUserStore.getState
  >;

  beforeEach(() => {
    mockGetState.mockClear();
  });

  describe("useRequestOtp", () => {
    it("should request OTP successfully", async () => {
      const { result } = renderHook(() => useRequestOtp(), {
        wrapper: createWrapper(),
      });

      const mutation = result.current;

      await waitFor(async () => {
        const response = await mutation.mutateAsync("1234567890");
        expect(response.success).toBe(true);
      });
    });
  });

  describe("useValidateOtp", () => {
    it("should validate OTP successfully", async () => {
      const mockSetUserSession = jest.fn();
      const mockSetAuthenticated = jest.fn();

      mockGetState.mockReturnValue({
        setUserSession: mockSetUserSession,
        setAuthenticated: mockSetAuthenticated,
      } as any);

      const { result } = renderHook(() => useValidateOtp(), {
        wrapper: createWrapper(),
      });

      const mutation = result.current;

      await waitFor(async () => {
        const response = await mutation.mutateAsync({
          mobileNumber: "1234567890",
          otp: "1234",
        });
        expect(response.success).toBe(true);
        expect(mockSetUserSession).toHaveBeenCalled();
        expect(mockSetAuthenticated).toHaveBeenCalledWith(true);
      });
    });
  });

  describe("useTokenLogin", () => {
    it("should login successfully with valid credentials", async () => {
      const mockSetUserSession = jest.fn();
      const mockSetAuthenticated = jest.fn();

      mockGetState.mockReturnValue({
        setUserSession: mockSetUserSession,
        setAuthenticated: mockSetAuthenticated,
      } as any);

      const { result } = renderHook(() => useTokenLogin(), {
        wrapper: createWrapper(),
      });

      const mutation = result.current;
      const credentials = {
        authToken: "test-token",
        userCode: "user-123",
        customerCode: "customer-456",
      };

      await waitFor(async () => {
        const response = await mutation.mutateAsync(credentials);
        expect(response.success).toBe(true);
        expect(mockSetUserSession).toHaveBeenCalledWith(
          "user-123",
          "customer-456"
        );
        expect(mockSetAuthenticated).toHaveBeenCalledWith(true);
      });
    });
  });

  describe("useLogout", () => {
    it("should logout successfully", async () => {
      const mockLogout = jest.fn();

      mockGetState.mockReturnValue({
        logout: mockLogout,
      } as any);

      const { result } = renderHook(() => useLogout(), {
        wrapper: createWrapper(),
      });

      const mutation = result.current;

      await waitFor(async () => {
        await mutation.mutateAsync();
        expect(mockLogout).toHaveBeenCalled();
      });
    });
  });

  describe("useAuthCheck", () => {
    it("should check auth status successfully", async () => {
      const mockSetAuthenticated = jest.fn();
      const mockSetUserSession = jest.fn();

      mockGetState.mockReturnValue({
        setAuthenticated: mockSetAuthenticated,
        setUserSession: mockSetUserSession,
      } as any);

      const { result } = renderHook(() => useAuthCheck(), {
        wrapper: createWrapper(),
      });

      await waitFor(() => {
        expect(result.current.data).toBe(true);
        expect(mockSetAuthenticated).toHaveBeenCalledWith(true);
        expect(mockSetUserSession).toHaveBeenCalledWith(
          "user-123",
          "customer-456"
        );
      });
    });
  });
});
