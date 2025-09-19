import React from "react";
import { render, screen } from "@testing-library/react";
import LegendItem from "@/app/dashboard/(home)/components/fbs/LegendItem";

describe("LegendItem", () => {
  const defaultProps = {
    range: "0 to 30",
    label: "Poor",
    colorClass: "text-error-500",
  };

  it("renders range and label correctly", () => {
    render(<LegendItem {...defaultProps} />);

    expect(screen.getByText("0 to 30")).toBeInTheDocument();
    expect(screen.getByText("Poor")).toBeInTheDocument();
  });

  it("applies correct color class", () => {
    const { container } = render(<LegendItem {...defaultProps} />);

    expect(container.querySelector(".text-error-500")).toBeInTheDocument();
  });

  it("renders with different color classes", () => {
    const { container, rerender } = render(
      <LegendItem
        range="31 to 60"
        label="Average"
        colorClass="text-yellow-600"
      />
    );

    expect(container.querySelector(".text-yellow-600")).toBeInTheDocument();

    rerender(
      <LegendItem
        range="61 to 100"
        label="Good"
        colorClass="text-success-600"
      />
    );

    expect(container.querySelector(".text-success-600")).toBeInTheDocument();
  });

  it("handles empty props gracefully", () => {
    const { container } = render(
      <LegendItem range="" label="" colorClass="" />
    );

    // Should not crash and render the component structure
    expect(container.querySelector(".flex-1")).toBeInTheDocument();
    expect(container.querySelector(".rounded")).toBeInTheDocument();
  });
});
