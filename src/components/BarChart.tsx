"use client";

import { tailwindColors } from "@/lib/colors";
import { CommonUtils } from "@/utils/commonUtils";
import {
  BarController,
  BarElement,
  CategoryScale,
  Chart,
  ChartConfiguration,
  LinearScale,
  LineController,
  LineElement,
  PointElement,
  Title,
  Tooltip,
} from "chart.js";
import annotationPlugin from "chartjs-plugin-annotation";
import { useEffect, useRef, useState } from "react";
import Legend from "./Legend";

Chart.register(
  BarElement,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Title,
  BarController,
  LineController,
  annotationPlugin
);

export default function BarChart({
  labels,
  datasets,
  networth,
}: BarChartProps) {
  const chartRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstanceRef = useRef<Chart<"bar", number[], string> | null>(null);
  const [barWidth, setBarWidth] = useState(100);
  const [pointRadius, setPointRadius] = useState(4);

  // ✅ Responsive bar width
  useEffect(() => {
    const handleResize = () => {
      setBarWidth(window.innerWidth < 640 ? 50 : 100);
      setPointRadius(window.innerWidth < 640 ? 3 : 4);
    };
    handleResize(); // set initial
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const ctx = chartRef.current?.getContext("2d");
    if (!ctx) return;

    const allDataPoints = datasets.flatMap((dataset) => dataset.data);
    const highestValue = Math.max(...allDataPoints);
    const maxValue = getNiceMax(highestValue);

    const chartConfig: ChartConfiguration<"bar", number[], string> = {
      type: "bar",
      data: {
        labels,
        datasets,
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        indexAxis: "x",
        plugins: {
          legend: {
            display: false,
          },
          datalabels: {
            display: false,
          },
          annotation: {
            annotations: {
              line1: {
                type: "line",
                yMin: networth,
                yMax: networth,
                borderColor: tailwindColors["blue-brand"]["500"],
                borderWidth: 1,
                borderDash: [5, 5],
              },
              point1: {
                type: "point",
                xValue: 0,
                yValue: networth,
                backgroundColor: tailwindColors["blue-brand"]["500"],
                borderWidth: 1,
                radius: pointRadius,
              },
            },
          },
          datalabels: { display: false },
          tooltip: {
            callbacks: {
              label: (context) => {
                const val = context.raw as number;
                return CommonUtils.formatCurrency(val);
              },
            },
          },
        },
        scales: {
          x: {
            stacked: false,
            beginAtZero: true,
            ticks: {
              maxTicksLimit: 1,
              color: tailwindColors["neutral-gray"]["500"],
              maxRotation: 0,
              minRotation: 0,
            },
            grid: {
              tickLength: 8,
              color: tailwindColors["neutral-gray"]["300"],
              drawTicks: false,
            },
          },
          y: {
            stacked: false,
            min: 0,
            beginAtZero: true,
            max: maxValue,
            ticks: {
              // stepSize: maxValue,
              color: tailwindColors["neutral-gray"]["500"],
              // count: 9,
              font: {
                size: 12,
              },
              callback: (value: number) => {
                return CommonUtils.formatCurrencyInNumber(value);
              },
            },
            grid: {
              color: tailwindColors["neutral-gray"]["200"],
              tickLength: 11,
            },
          },
        },
        datasets: {
          bar: {
            barThickness: barWidth,
          },
        },
      },
    };

    if (!chartInstanceRef.current) {
      chartInstanceRef.current = new Chart(ctx, chartConfig);
    } else {
      chartInstanceRef.current.data.labels = labels;
      chartInstanceRef.current.data.datasets = datasets;
      chartInstanceRef.current.options.scales!.y!.max = maxValue;
      chartInstanceRef.current.options.datasets!.bar!.barThickness = barWidth;
      chartInstanceRef.current.update();
    }

    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
        chartInstanceRef.current = null;
      }
    };
  }, [labels, datasets, barWidth, networth, pointRadius]);

  return (
    <div className="w-full flex flex-col gap-2 ">
      <Legend
        items={[
          {
            type: "box",
            label: "Assets",
            color: tailwindColors.success["300"],
          },
          {
            type: "box",
            label: "Liabilities",
            color: tailwindColors.error["300"],
          },
          {
            type: "line",
            label: "Total Net Worth",
            color: tailwindColors["blue-brand"]["300"],
            pointColor: tailwindColors["blue-brand"]["500"],
          },
        ]}
      />

      {/* <div className="relative w-full mx-auto"> */}
      <div className="relative w-full aspect-[16/9] lg:mt-2 mx-auto">
        <canvas ref={chartRef}></canvas>
      </div>
    </div>
  );
}

export interface BarChartProps {
  networth: number;
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor: string;
    pointBackgroundColor?: string;
  }[];
}

function getNiceMax(value: number): number {
  if (value <= 0) return 0;

  const magnitude = Math.pow(10, Math.floor(Math.log10(value)));
  const normalized = value / magnitude;

  // Use finer steps [1, 2, 3, 5, 10]
  const steps = [1, 2, 3, 5, 10];

  let niceNormalized = steps.find((step) => step >= normalized);
  if (!niceNormalized) {
    // if it's larger than 10, bump to 10 and increase magnitude
    niceNormalized = 10;
  }

  let niceMax = niceNormalized * magnitude;

  // if still less than or equal, push to next step
  if (niceMax <= value) {
    const nextIndex = steps.indexOf(niceNormalized) + 1;
    if (nextIndex < steps.length) {
      niceNormalized = steps[nextIndex];
      niceMax = niceNormalized * magnitude;
    } else {
      // roll over to next magnitude
      niceMax = 10 * magnitude;
    }
  }

  return niceMax;
}
