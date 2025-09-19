import { formatCurrency } from "@/utils/utils";
import Image from "next/image";
import { useState } from "react";
import { Doughnut } from "react-chartjs-2";
import PieLegend from "../pie-legend";
import PortfolioTag from "../portfolio-tags";

// --- Mobile View Component ---
const MobileViewTotalAssetPortfolio = ({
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

  const handleSegmentClick = (index) => {
    setActiveSegment((prev) => (prev === index ? null : index));
  };

  return (
    <div className="flex w-full flex-col items-stretch gap-8 font-fira">
      <div className="flex flex-col items-start gap-2 text-center">
        <div className="flex gap-2">
          <Image
            src="/icons/pie_asset.svg"
            alt="Total Asset Portfolio"
            width={40}
            height={40}
          />
          <h2 className="text-lg font-medium leading-7 text-neutral-gray-950">
            Total Asset Portfolio
          </h2>
        </div>
        <div className="text-4xl font-normal leading-10 font-spirits text-neutral-gray-950">
          {formatCurrency(totalValue)}
        </div>
        <p className="text-neutral-gray-500 font-sm font-fira leading-tight font-normal">
          Diversified across {assets.length} asset classes
        </p>
        <div className="mt-1 flex flex-wrap justify-start gap-3">
          {pieData.map((item, index) => {
            const colorSet =
              portfolioColors[item.particular] || portfolioColors.Default;
            return (
              <div
                key={item.particular}
                onClick={() => handleSegmentClick(index)}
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
      <div className="flex flex-col items-center gap-8">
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
        <div className="w-full max-w-xs space-y-2.5 text-sm">
          {pieData.map((item, index) => {
            const colorSet =
              portfolioColors[item.particular] || portfolioColors.Default;
            return (
              <div
                key={item.particular}
                onClick={() => handleSegmentClick(index)}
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

export default MobileViewTotalAssetPortfolio;
