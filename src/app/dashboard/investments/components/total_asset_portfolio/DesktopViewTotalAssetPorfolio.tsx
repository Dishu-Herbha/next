import { formatCurrency } from "@/utils/utils";
import Image from "next/image";
import { useState } from "react";
import { Doughnut } from "react-chartjs-2";
import PieLegend from "../pie-legend";
import PortfolioTag from "../portfolio-tags";

// --- Desktop View Component ---

const DesktopViewTotalAssetPorfolio = ({
  pieData,
  portfolioColors,
  totalValue,
  assets,
}) => {
  const [activeSegment, setActiveSegment] = useState(null);

  const backgroundColors = pieData.map((item, index) => {
    if (Number(item.percentage) <= 0) return null;
    const colorSet =
      portfolioColors[item.particular] || portfolioColors.Default;
    const color = colorSet.legend;
    if (activeSegment === null || index === activeSegment) {
      return color;
    }
    return `${color}4D`;
  });

  const chartData = {
    labels: assets.map((item) => item.particular),
    datasets: [
      {
        data: assets.map((item) => Number(item.percentage)),
        backgroundColor: backgroundColors,
        hoverBackgroundColor: backgroundColors,
        borderWidth: 0,
      },
    ],
  };

  return (
    <div className="flex w-full items-center justify-between font-fira">
      <div className="flex flex-col items-start gap-2">
        <div className="flex items-center gap-2">
          <Image
            src="/icons/pie_asset.svg"
            alt="Total Asset Portfolio"
            width={40}
            height={40}
          />
          <h2 className="justify-start text-lg font-medium leading-7 text-neutral-gray-950">
            Total Asset Portfolio
          </h2>
        </div>
        <div className="justify-start text-4xl font-normal font-spirits leading-10 text-neutral-gray-950">
          {formatCurrency(totalValue)}
        </div>
        <p className="text-neutral-gray-500 font-sm font-fira leading-tight font-normal">
          Diversified across {assets.length} asset classes
        </p>
        <div className="mt-1 flex flex-wrap justify-start gap-3">
          {pieData.map((item, index) => {
            if (Number(item.percentage) <= 0) return null;
            const colorSet =
              portfolioColors[item.particular] || portfolioColors.Default;
            return (
              <div
                key={item.particular}
                onMouseEnter={() => setActiveSegment(index)}
                onMouseLeave={() => setActiveSegment(null)}
                className="cursor-pointer transition-opacity duration-200"
                style={{
                  opacity:
                    activeSegment === null || activeSegment === index ? 1 : 0.3,
                }}
              >
                <PortfolioTag bg={colorSet.bg} label={item.particular} />
              </div>
            );
          })}
        </div>
      </div>
      {/* Right Section: Chart and Legend */}
      <div className="flex items-center gap-12">
        <div className="relative h-48 w-48">
          <Doughnut
            data={chartData}
            options={{
              cutout: "55%",
              plugins: {
                legend: { display: false },
                tooltip: { enabled: false },
                datalabels: { display: false },
              },
              responsive: true,
              maintainAspectRatio: false,
            }}
          />
        </div>
        <div className="w-56 space-y-2.5 text-sm">
          {pieData.map((item, index) => {
            if (Number(item.percentage) <= 0) return null;
            const colorSet =
              portfolioColors[item.particular] || portfolioColors.Default;
            return (
              <div
                key={item.particular}
                onMouseEnter={() => setActiveSegment(index)}
                onMouseLeave={() => setActiveSegment(null)}
                className="cursor-pointer transition-opacity duration-200"
                style={{
                  opacity:
                    activeSegment === null || activeSegment === index ? 1 : 0.3,
                }}
              >
                <PieLegend
                  color={colorSet.legend}
                  label={item.particular}
                  percentage={item.percentage}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default DesktopViewTotalAssetPorfolio;
