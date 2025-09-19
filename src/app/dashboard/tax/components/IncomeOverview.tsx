"use client";

import DoughnutChart from "@/components/DoughnutChart-Liabilities";
import { useMemo } from "react";

interface IncomeOverviewProps {
  income: number;
  business: number;
  additional: number;
}

export default function IncomeOverview({
  income,
  business,
  additional,
}: IncomeOverviewProps) {
  const chartMemo = useMemo(() => {
    const labels = ["Salary Income", "Business Income", "Additional Income"];
    const datasets = [
      {
        data: [income, business, additional],
        backgroundColor: ["#90B8A4", "#B0A9DC", "#FCCB4D"],
        borderWidth: 0,
      },
    ];
    return { labels, datasets };
  }, [income, business, additional]);

  return (
    <div className="w-full p-6 bg-white rounded-lg shadow-[0px_1px_4px_rgba(12,12,13,0.05),0px_1px_4px_rgba(12,12,13,0.10)] flex flex-col items-center gap-5 overflow-hidden">
      {/* Header */}
      <div className="w-full flex items-center gap-4">
        <div className="text-black/80 text-lg font-medium font-fira leading-7">
          Income Overview
        </div>
      </div>

      {/* Chart + Legend */}
      <div className="w-full flex flex-col md:flex-row justify-center items-center gap-8 md:gap-10">
        {/* Legend with Values */}
        <div className="w-full md:w-64 flex flex-col gap-4 md:gap-6 mt-6 md:mt-0">
          {chartMemo.labels.map((label, index) => (
            <div
              key={index}
              className="flex justify-between items-center w-full gap-3"
            >
              <div className="flex items-center gap-2">
                <span
                  className="w-3.5 h-3.5 rounded-sm"
                  style={{
                    backgroundColor:
                      chartMemo.datasets[0].backgroundColor[index],
                  }}
                />
                <span className="text-neutral-gray-950 text-base font-normal font-fira leading-normal">
                  {label}:
                </span>
              </div>
              <span className="text-neutral-gray-950 text-base font-normal font-fira leading-normal">
                ₹{chartMemo.datasets[0].data[index].toLocaleString("en-IN")}
              </span>
            </div>
          ))}
        </div>
        {/* Doughnut Chart */}
        <div className="w-40 h-40">
          <DoughnutChart
            labels={chartMemo.labels}
            datasets={chartMemo.datasets}
          />
        </div>
      </div>
    </div>
  );
}
