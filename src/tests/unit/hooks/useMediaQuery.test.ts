import { renderHook, act } from "@testing-library/react";
import { useMediaQuery } from "@/hooks/useMediaQuery";

// Mock window.matchMedia
const mockMatchMedia = jest.fn();

beforeAll(() => {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: mockMatchMedia,
  });
});

describe("useMediaQuery", () => {
  beforeEach(() => {
    mockMatchMedia.mockClear();
  });

  it("returns true when media query matches", () => {
    const mockMediaQueryList = {
      matches: true,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    };

    mockMatchMedia.mockReturnValue(mockMediaQueryList);

    const { result } = renderHook(() => useMediaQuery("(min-width: 768px)"));

    expect(result.current).toBe(true);
    expect(mockMatchMedia).toHaveBeenCalledWith("(min-width: 768px)");
  });

  it("returns false when media query does not match", () => {
    const mockMediaQueryList = {
      matches: false,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    };

    mockMatchMedia.mockReturnValue(mockMediaQueryList);

    const { result } = renderHook(() => useMediaQuery("(min-width: 768px)"));

    expect(result.current).toBe(false);
  });

  it("sets up event listeners for media query changes", () => {
    const mockAddEventListener = jest.fn();
    const mockRemoveEventListener = jest.fn();

    const mockMediaQueryList = {
      matches: false,
      addEventListener: mockAddEventListener,
      removeEventListener: mockRemoveEventListener,
    };

    mockMatchMedia.mockReturnValue(mockMediaQueryList);

    const { unmount } = renderHook(() => useMediaQuery("(min-width: 768px)"));

    expect(mockAddEventListener).toHaveBeenCalledWith(
      "change",
      expect.any(Function)
    );

    unmount();

    expect(mockRemoveEventListener).toHaveBeenCalledWith(
      "change",
      expect.any(Function)
    );
  });

  it("updates state when media query matches initially", () => {
    const mockMediaQueryList = {
      matches: true,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    };

    mockMatchMedia.mockReturnValue(mockMediaQueryList);

    const { result } = renderHook(() => useMediaQuery("(min-width: 768px)"));

    expect(result.current).toBe(true);
  });

  it("updates state when media query changes", () => {
    let changeListener: (() => void) | null = null;

    const mockMediaQueryList = {
      matches: false,
      addEventListener: jest.fn((event, listener) => {
        if (event === "change") {
          changeListener = listener;
        }
      }),
      removeEventListener: jest.fn(),
    };

    mockMatchMedia.mockReturnValue(mockMediaQueryList);

    const { result, rerender } = renderHook(() =>
      useMediaQuery("(min-width: 768px)")
    );

    expect(result.current).toBe(false);

    // Simulate media query change
    mockMediaQueryList.matches = true;
    if (changeListener) {
      act(() => {
        changeListener();
      });
    }
    rerender();

    expect(result.current).toBe(true);
  });
});
