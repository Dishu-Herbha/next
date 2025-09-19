"use client";

import { useEffect, useRef, useState } from "react";
import {
  Chart,
  ArcElement,
  Tooltip,
  DoughnutController,
  ChartConfiguration,
} from "chart.js";
import Legend from "./Legend";
import { CommonUtils } from "@/utils/commonUtils";

Chart.register(ArcElement, Tooltip, DoughnutController);

export default function DoughnutChart({
  labels,
  datasets,
  percentages, // ✅ new prop
  showLegend = false,
}: DoughnutChartProps) {
  const chartRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstanceRef = useRef<Chart<"doughnut", number[], string> | null>(
    null
  );

  const [legendFontSize, setLegendFontSize] = useState(16);
  const [legendLineHeight, setLegendLineHeight] = useState(1.5);
  const [barWidth, setBarWidth] = useState("55%");

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 640;
      setLegendLineHeight(mobile ? 1.2 : 1.5);
      setLegendFontSize(mobile ? 12 : 16);
      setBarWidth(mobile ? "70%" : "60%");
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
          datalabels: {
            display: false,
          },
          legend: {
            display: false, // we use custom Legend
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
    };

    if (!chartInstanceRef.current) {
      chartInstanceRef.current = new Chart(ctx, chartConfig);
    } else {
      chartInstanceRef.current.data.labels = labels;
      chartInstanceRef.current.data.datasets = datasets;
      chartInstanceRef.current.options.plugins!.legend!.labels!.font = {
        family: "'Fira Sans', sans-serif",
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

  return (
    <div className="flex justify-center items-center w-full">
      <div className="flex flex-row items-center gap-4">
        {/* Chart */}
        <div className="w-40 h-40">
          <canvas ref={chartRef}></canvas>
        </div>

        {/* Legend */}
        {showLegend && (
          <div className="flex flex-col gap-2 text-xs">
            <Legend
              items={labels.map((label, index) => {
                return {
                  label,
                  type: "box",
                  color: datasets[0].backgroundColor[index],
                  percentage: `(${percentages?.[index] ?? ""})`,
                };
              })}
              isRow={false}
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
};
