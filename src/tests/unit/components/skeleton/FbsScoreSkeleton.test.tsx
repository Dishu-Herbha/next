import React from "react";
import { render } from "@testing-library/react";
import FbsScoreSkeleton from "@/components/skeleton/FbsScoreSkeleton";

describe("FbsScoreSkeleton", () => {
  it("renders skeleton loading state", () => {
    const { container } = render(<FbsScoreSkeleton />);

    // Check for skeleton elements
    const skeletonElements = container.querySelectorAll(
      '[class*="animate-pulse"]'
    );
    expect(skeletonElements.length).toBeGreaterThan(0);
  });

  it("renders without crashing", () => {
    expect(() => render(<FbsScoreSkeleton />)).not.toThrow();
  });

  it("has proper structure for FBS score skeleton", () => {
    const { container } = render(<FbsScoreSkeleton />);

    // Should have a container element
    expect(container.firstChild).toBeInTheDocument();
  });
});
