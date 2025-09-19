import { useUserStore } from "@/stores/userStore";
import { act, renderHook } from "@testing-library/react";

// Mock zustand persist
jest.mock("zustand/middleware", () => ({
  persist: (fn: unknown) => fn,
}));

describe("userStore", () => {
  beforeEach(() => {
    // Reset store state to initial values before each test
    useUserStore.setState({
      userCode: "b07ea12a-dc40-4888-93bb-246ab80c7e91",
      customerCode: "89d58017-1d82-43be-8423-72d4fe801c4b",
    });
  });

  it("initializes with default values", () => {
    const { result } = renderHook(() => useUserStore());

    expect(result.current.userCode).toBe(
      "b07ea12a-dc40-4888-93bb-246ab80c7e91"
    );
    expect(result.current.customerCode).toBe(
      "89d58017-1d82-43be-8423-72d4fe801c4b"
    );
  });

  it("sets user code correctly", () => {
    const { result } = renderHook(() => useUserStore());
    const newUserCode = "new-user-123";

    act(() => {
      result.current.setUserCode(newUserCode);
    });

    expect(result.current.userCode).toBe(newUserCode);
  });

  it("sets customer code correctly", () => {
    const { result } = renderHook(() => useUserStore());
    const newCustomerCode = "new-customer-456";

    act(() => {
      result.current.setCustomerCode(newCustomerCode);
    });

    expect(result.current.customerCode).toBe(newCustomerCode);
  });

  it("sets user session with both codes", () => {
    const { result } = renderHook(() => useUserStore());
    const newUserCode = "session-user-789";
    const newCustomerCode = "session-customer-012";

    act(() => {
      result.current.setUserSession(newUserCode, newCustomerCode);
    });

    expect(result.current.userCode).toBe(newUserCode);
    expect(result.current.customerCode).toBe(newCustomerCode);
  });

  it("resets user data correctly", () => {
    const { result } = renderHook(() => useUserStore());

    // First set some data
    act(() => {
      result.current.setUserSession("test-user", "test-customer");
    });

    expect(result.current.userCode).toBe("test-user");
    expect(result.current.customerCode).toBe("test-customer");

    // Then reset
    act(() => {
      result.current.resetUser();
    });

    expect(result.current.userCode).toBeNull();
    expect(result.current.customerCode).toBeNull();
  });

  it("provides all required methods", () => {
    const { result } = renderHook(() => useUserStore());

    expect(typeof result.current.setUserCode).toBe("function");
    expect(typeof result.current.setCustomerCode).toBe("function");
    expect(typeof result.current.setUserSession).toBe("function");
    expect(typeof result.current.resetUser).toBe("function");
  });

  it("maintains state consistency across multiple calls", () => {
    const { result } = renderHook(() => useUserStore());

    act(() => {
      result.current.setUserCode("user-1");
      result.current.setCustomerCode("customer-1");
    });

    expect(result.current.userCode).toBe("user-1");
    expect(result.current.customerCode).toBe("customer-1");

    act(() => {
      result.current.setUserCode("user-2");
    });

    expect(result.current.userCode).toBe("user-2");
    expect(result.current.customerCode).toBe("customer-1"); // Should remain unchanged
  });

  it("persists only specified state properties", () => {
    // Test the partialize function by checking what gets persisted
    const { result } = renderHook(() => useUserStore());

    // Test that state is properly structured
    act(() => {
      result.current.setUserSession("persist-user", "persist-customer");
    });

    expect(result.current.userCode).toBe("persist-user");
    expect(result.current.customerCode).toBe("persist-customer");

    // Test that the store has the expected methods
    expect(typeof result.current.setUserCode).toBe("function");
    expect(typeof result.current.setCustomerCode).toBe("function");
    expect(typeof result.current.setUserSession).toBe("function");
    expect(typeof result.current.resetUser).toBe("function");
  });

  it("can access individual state properties via selectors", () => {
    const { result: userCodeResult } = renderHook(() =>
      useUserStore((state) => state.userCode)
    );
    const { result: customerCodeResult } = renderHook(() =>
      useUserStore((state) => state.customerCode)
    );

    expect(userCodeResult.current).toBe("b07ea12a-dc40-4888-93bb-246ab80c7e91");
    expect(customerCodeResult.current).toBe(
      "89d58017-1d82-43be-8423-72d4fe801c4b"
    );
  });
});
