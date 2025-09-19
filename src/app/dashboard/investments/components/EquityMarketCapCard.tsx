"use client";

import { EquityCap, MFAllocation } from "@/models/workbook/model/page5";
import {
  ArcElement,
  Chart,
  ChartData,
  Chart as ChartJS,
  ChartOptions,
  Legend,
  Tooltip,
} from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend, ChartDataLabels);

type DataItem = {
  name: string;
  percentage: number;
  value: number;
  color: string;
};

interface PortfolioProps {
  portfolioAllocation: MFAllocation[];
  equityCapData: EquityCap[];
}

export default function PortfolioSummary({ portfolioAllocation, equityCapData }: PortfolioProps) {
  const [isMobileDevice, setIsMobileDevice] = useState(false);

  // Detect mobile based on screen width
  useEffect(() => {
    const handleResize = () => setIsMobileDevice(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const safeValue = (s?: string) => (s ? Number(parseFloat(s.replace(/[^0-9.-]/g, ""))) : 0);
  const safePercentage = (s?: string) => (s ? Number(parseFloat(s.replace("%", "").replace(/[^0-9.-]/g, ""))) : 0);

  const formatCurrency = (value: number) => {
    if (value >= 100000) return `₹${(value / 100000).toFixed(2)}L`;
    if (value >= 1000) return `₹${(value / 1000).toFixed(0)}K`;
    return `₹${value}`;
  };

  const colorsAllocation = ["#5A99D2", "#FDC744", "#90BEA4"];
  const colorsEquityCap = ["#6956A6", "#B1A7DC", "#C6C4E9"];

  const portfolioData = useMemo<DataItem[]>(
    () =>
      portfolioAllocation.map((item, i) => ({
        name: item?.title ?? "—",
        value: safeValue(item?.value),
        percentage: safePercentage(item?.percantage),
        color: colorsAllocation[i % colorsAllocation.length],
      })),
    [portfolioAllocation]
  );

  const equityData = useMemo<DataItem[]>(
    () =>
      equityCapData.map((item, i) => ({
        name: item?.title ? item.title.replace(/\s*Cap\s*/gi, "") : "—",
        value: safeValue(item?.value),
        percentage: safePercentage(item?.percantage),
        color: colorsEquityCap[i % colorsEquityCap.length],
      })),
    [equityCapData]
  );

  const chartOptions: ChartOptions<"doughnut"> = {
    plugins: { legend: { display: false }, tooltip: { enabled: false }, datalabels: { display: false } },
    cutout: "55%",
    responsive: true,
    maintainAspectRatio: false,
    hover: {
      mode: null, // disables hover interactions entirely
      intersect: false,
    },
  };

  const buildChartData = (data: DataItem[]): ChartData<"doughnut"> => ({
    labels: data.filter(d => d.value > 0).map(d => d.name),
    datasets: [
      {
        data: data.filter(d => d.value > 0).map(d => d.value),
        backgroundColor: data.filter(d => d.value > 0).map(d => d.color),
        borderColor: "transparent",
        borderWidth: 0,
      },
    ],
  });

  const portfolioChartData = useMemo(() => buildChartData(portfolioData), [portfolioData]);
  const equityChartData = useMemo(() => buildChartData(equityData), [equityData]);

  const Card: React.FC<{ title: string; data: DataItem[]; chartData: ChartData<"doughnut"> }> = ({
    title,
    data,
    chartData,
  }) => {
    const chartRef = useRef<Chart<"doughnut">>(null);
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const highlightSlice = (index: number | null, triggeredByLegend = true) => {
      if (!chartRef.current) return;
      const chart = chartRef.current;
      const dataset = chart.data.datasets[0];
      dataset.backgroundColor = data.map((d, i) =>
        index === null ? d.color : i === index ? d.color : `${d.color}40`
      );
      chart.update();
    };

    useEffect(() => {
      highlightSlice(activeIndex);
    }, [activeIndex, data]);

    const handleTap = (idx: number) => {
      setActiveIndex(activeIndex === idx ? null : idx);
    };

    return (
      <div className="self-stretch p-6 sm:p-4 md:p-6 bg-white rounded-lg shadow-md flex flex-col justify-between gap-3">
        <div className="text-neutral-gray-950 text-base font-medium font-fira">{title}</div>

        {isMobileDevice ? (
          // Mobile Layout (keep your original layout)
          <div className="flex flex-col justify-center items-center gap-6">
            <div className="w-40 h-40 min-h-[160px] flex justify-center items-center">
              <Doughnut ref={chartRef} data={chartData} options={chartOptions} />
            </div>
            <div className="self-stretch flex flex-col justify-start items-start gap-3">
              {data.map((item, idx) => (
                <div
                  key={idx}
                  className="self-stretch flex justify-between items-start"
                  onClick={() => handleTap(idx)} // Mobile tap effect
                >
                  <div className="w-20 flex justify-start items-center gap-2">
                    <div
                      className="w-4 h-4 rounded-sm flex-shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-neutral-gray-600 text-sm font-normal font-fira">{item.name}:</span>
                  </div>
                  <span className="text-neutral-gray-950 text-sm font-medium font-fira text-right min-w-9">
                    {item.percentage}%
                  </span>
                  <span className="text-neutral-gray-950 text-sm font-medium font-fira text-right min-w-20">
                    {formatCurrency(item.value)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          // Desktop Layout (keep your original layout)
          <div className="flex items-center gap-10">
            <div className="w-56 flex flex-col justify-start items-start gap-3">
              {data.map((item, idx) => (
                <div
                  key={idx}
                  className="self-stretch flex justify-between items-start"
                  onMouseEnter={() => highlightSlice(idx)}
                  onMouseLeave={() => highlightSlice(null)}
                >
                  <div className="w-20 flex justify-start items-center gap-2">
                    <div
                      className="w-4 h-4 rounded-sm flex-shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-neutral-gray-600 text-sm font-normal font-fira">{item.name}:</span>
                  </div>
                  <span className="text-neutral-gray-950 text-sm font-medium font-fira text-right min-w-9">
                    {item.percentage}%
                  </span>
                  <span className="text-neutral-gray-950 text-sm font-medium font-fira text-right min-w-20">
                    {formatCurrency(item.value)}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex justify-center items-center ml-4 min-w-52">
              <Doughnut ref={chartRef} data={chartData} options={chartOptions} />
            </div>
          </div>
        )}
        <div className="text-neutral-gray-500 text-sm font-normal font-fira">Categorisation is based on Stocks</div>
      </div>
    );
  };


  return (
    <div className="self-stretch flex flex-col lg:flex-row gap-5 w-full mt-3">

      {portfolioData.some(item => item.value > 0 || item.percentage > 0) && (
        <div className="w-full lg:w-1/2">
          <Card title="Mutual Fund Portfolio Allocation" data={portfolioData} chartData={portfolioChartData} />
        </div>
      )}

      {equityData.some(item => item.value > 0 || item.percentage > 0) && (
        <div className="w-full lg:w-1/2">
          <Card title="Equity Market Cap Distribution (Domestic)" data={equityData} chartData={equityChartData} />
        </div>
      )}
    </div>
  );
}