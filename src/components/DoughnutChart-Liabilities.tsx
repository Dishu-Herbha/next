"use client";

import { CommonUtils } from "@/utils/commonUtils";
import {
  ArcElement,
  Chart,
  ChartConfiguration,
  DoughnutController,
  Plugin,
  Tooltip,
} from "chart.js";
import { useEffect, useRef, useState } from "react";
import Legend from "./Legend";

Chart.register(ArcElement, Tooltip, DoughnutController);

// Custom plugin to display percentage labels on chart segments
const percentageLabelsPlugin: Plugin<"doughnut"> = {
  id: "percentageLabels",
  afterDatasetsDraw(chart) {
    const { ctx, data } = chart;
    const dataset = data.datasets[0];
    const total = dataset.data.reduce((sum, value) => sum + value, 0);

    chart.getDatasetMeta(0).data.forEach((arc, index) => {
      const value = dataset.data[index];
      const percentage = ((value / total) * 100).toFixed(0);

      // Only show labels for non-zero values
      if (value > 0) {
        // Get the position for the label (center of the arc)
        const { x, y } = arc.tooltipPosition(true);

        // Set text properties to match your specification
        ctx.save();
        ctx.font = "500 14px 'Fira Sans', sans-serif"; // font-medium = 500 weight, text-sm = 14px
        ctx.fillStyle = "#ffffff"; // text-white
        ctx.textAlign = "center"; // Center align for chart labels
        ctx.textBaseline = "middle";

        // Add text shadow for better visibility
        ctx.shadowColor = "rgba(0, 0, 0, 0.5)";
        ctx.shadowBlur = 2;
        ctx.shadowOffsetX = 1;
        ctx.shadowOffsetY = 1;

        // Draw the percentage text
        ctx.fillText(`${percentage}%`, x, y);
        ctx.restore();
      }
    });
  },
};

export default function DoughnutChart({
  labels,
  datasets,
  percentages, // ✅ new prop
  showLegend = false,
  legendPosition = "right",
  width = "w-40",
  height = "h-40",
}: DoughnutChartProps) {
  const chartRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstanceRef = useRef<Chart<"doughnut", number[], string> | null>(
    null
  );

  const [legendFontSize, setLegendFontSize] = useState(16);
  const [legendLineHeight, setLegendLineHeight] = useState(1.5);
  const [barWidth, setBarWidth] = useState("60%");

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 640;
      setLegendLineHeight(mobile ? 1.2 : 1.5);
      setLegendFontSize(mobile ? 12 : 16);
      // setBarWidth(mobile ? "70%" : "60%");
      setBarWidth("60%");
    };

    handleResize(); // initial
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const ctx = chartRef.current?.getContext("2d");
    if (!ctx) return;

    const chartConfig: ChartConfiguration<"doughnut", number[], string> = {
      type: "doughnut",
      data: {
        labels,
        datasets,
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: barWidth,
        plugins: {
          legend: {
            display: false, // we use custom Legend
          },
          datalabels: {
            display: false,
          },
          tooltip: {
            callbacks: {
              label: (context) => {
                const val = context.raw as number;
                return CommonUtils.formatCurrency(val);
              },
            },
          },
        },
      },
      plugins: [percentageLabelsPlugin], // Add our custom plugin
    };

    if (!chartInstanceRef.current) {
      chartInstanceRef.current = new Chart(ctx, chartConfig);
    } else {
      chartInstanceRef.current.data.labels = labels;
      chartInstanceRef.current.data.datasets = datasets;
      chartInstanceRef.current.options.plugins!.legend!.labels!.font = {
        family: "'fira-sans', sans-serif",
        size: legendFontSize,
        weight: 400,
        lineHeight: legendLineHeight,
      };
      chartInstanceRef.current.update();
    }

    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
        chartInstanceRef.current = null;
      }
    };
  }, [
    labels,
    datasets,
    showLegend,
    legendFontSize,
    legendLineHeight,
    barWidth,
  ]);

  const isLegendBelow = legendPosition === "bottom";

  return (
    <div className="flex justify-center items-center w-full">
      <div
        className={`flex gap-5 ${isLegendBelow
            ? "flex-col items-center w-full"
            : "flex-row items-center"
          }`}
      >
        {/* Chart */}
        <div className={`${width} ${height}`}>
          <canvas ref={chartRef}></canvas>
        </div>

        {/* Legend */}
        {showLegend && (
          <div className="flex flex-col gap-4 text-xs w-full">
            <Legend
              items={labels.map((label, index) => {
                return {
                  label,
                  type: "box",
                  color: datasets[0].backgroundColor[index],
                  percentage: `${percentages?.[index] ?? ""}`,
                };
              })}
              isRow={!isLegendBelow}
            />
          </div>
        )}
      </div>
    </div>
  );
}

type DoughnutChartProps = {
  labels: string[];
  datasets: {
    data: number[];
    backgroundColor: string[];
    borderWidth?: number;
  }[];
  percentages?: string[];
  showLegend?: boolean;
  legendPosition?: "right" | "bottom";
  width?: string;
  height?: string;
};
