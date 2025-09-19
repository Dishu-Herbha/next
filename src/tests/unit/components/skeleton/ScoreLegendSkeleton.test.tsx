import React from "react";
import { render } from "@testing-library/react";
import ScoreLegendSkeleton from "@/components/skeleton/ScoreLegendSkeleton";

describe("ScoreLegendSkeleton", () => {
  it("renders skeleton loading state", () => {
    const { container } = render(<ScoreLegendSkeleton />);

    // Check for skeleton elements
    const skeletonElements = container.querySelectorAll(
      '[class*="animate-pulse"]'
    );
    expect(skeletonElements.length).toBeGreaterThan(0);
  });

  it("renders without crashing", () => {
    expect(() => render(<ScoreLegendSkeleton />)).not.toThrow();
  });

  it("has proper structure for score legend skeleton", () => {
    const { container } = render(<ScoreLegendSkeleton />);

    // Should have a container element
    expect(container.firstChild).toBeInTheDocument();
  });
});
