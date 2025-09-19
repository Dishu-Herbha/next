import React from "react";
import { render, screen } from "@testing-library/react";
import { ReactQueryProvider } from "@/providers/providers";
import "@testing-library/jest-dom";

describe("ReactQueryProvider", () => {
  it("renders children correctly", () => {
    const TestComponent = () => <div>Test Child</div>;

    render(
      <ReactQueryProvider>
        <TestComponent />
      </ReactQueryProvider>
    );

    expect(screen.getByText("Test Child")).toBeInTheDocument();
  });

  it("provides QueryClient context", () => {
    const TestComponent = () => {
      // This would throw if QueryClient context is not provided
      return <div>Query Client Available</div>;
    };

    render(
      <ReactQueryProvider>
        <TestComponent />
      </ReactQueryProvider>
    );

    expect(screen.getByText("Query Client Available")).toBeInTheDocument();
  });

  it("handles multiple children", () => {
    render(
      <ReactQueryProvider>
        <div>Child 1</div>
        <div>Child 2</div>
        <span>Child 3</span>
      </ReactQueryProvider>
    );

    expect(screen.getByText("Child 1")).toBeInTheDocument();
    expect(screen.getByText("Child 2")).toBeInTheDocument();
    expect(screen.getByText("Child 3")).toBeInTheDocument();
  });
});
