import React from "react";
import { render, screen } from "@testing-library/react";
import FbsScoreBar from "@/app/dashboard/components/FbsScoreBar";

describe("FbsScoreBar", () => {
  it("renders with correct score display", () => {
    render(<FbsScoreBar score={75} />);

    expect(screen.getByText("75")).toBeInTheDocument();
    expect(screen.getByText("FBS")).toBeInTheDocument();
    expect(screen.getByText("(Financial Behaviour Score)")).toBeInTheDocument();
  });

  it("renders legend items correctly", () => {
    render(<FbsScoreBar score={50} />);

    expect(screen.getByText("0 to 30")).toBeInTheDocument();
    expect(screen.getByText("Poor")).toBeInTheDocument();
    expect(screen.getByText("31 to 60")).toBeInTheDocument();
    expect(screen.getByText("Average")).toBeInTheDocument();
    expect(screen.getByText("61 to 100")).toBeInTheDocument();
    expect(screen.getByText("Good")).toBeInTheDocument();
  });

  it("clamps score to 0-100 range", () => {
    const { rerender, container } = render(<FbsScoreBar score={-10} />);
    // Check for the score marker (not the range label)
    const scoreMarker = container.querySelector(".bg-\\[\\#4E85B8\\]");
    expect(scoreMarker).toHaveTextContent("0");

    rerender(<FbsScoreBar score={150} />);
    const scoreMarker2 = container.querySelector(".bg-\\[\\#4E85B8\\]");
    expect(scoreMarker2).toHaveTextContent("100");
  });

  it("displays score range labels", () => {
    render(<FbsScoreBar score={85} />);

    expect(screen.getByText("0")).toBeInTheDocument();
    expect(screen.getByText("100")).toBeInTheDocument();
  });

  it("applies correct styling for different score ranges", () => {
    const { container, rerender } = render(<FbsScoreBar score={25} />);

    // Test low score
    expect(container.querySelector(".text-error-500")).toBeInTheDocument();

    // Test medium score
    rerender(<FbsScoreBar score={45} />);
    expect(container.querySelector(".text-yellow-600")).toBeInTheDocument();

    // Test high score
    rerender(<FbsScoreBar score={85} />);
    expect(container.querySelector(".text-success-600")).toBeInTheDocument();
  });

  it("renders all 5 segments", () => {
    const { container } = render(<FbsScoreBar score={50} />);
    const segments = container.querySelectorAll('[class*="bg-gradient-to-r"]');
    expect(segments).toHaveLength(5);
  });
});
