import { useEffect, useMemo, useState } from "react";

import BarChart from "@/components/BarChart";
import TextGreyBackground from "@/components/TextGreyBackground";
import { tailwindColors } from "@/lib/colors";
import { CommonUtils } from "@/utils/commonUtils";
import Image from "next/image";
import { AssistanceDesk } from "./AssistanceDesk";

export default function NetworthCard({
  totalAssets = 0,
  totalLiabilities = 0,
  lastSynced,
  customer,
}: NetworthCardProps) {
  const networthValue = totalAssets - totalLiabilities;
  const assetsValue = totalAssets;
  const liabilitiesValue = totalLiabilities;

  const [labelFormat, setLabelFormat] = useState<"short" | "long">("long");

  useEffect(() => {
    const handleResize = () => {
      setLabelFormat(window.innerWidth < 640 ? "short" : "long");
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const chartData = useMemo(() => {
    const labels = CommonUtils.formatMonth(["March 2025"], labelFormat);
    return {
      labels: labels,
      datasets: [
        {
          label: "Assets",
          data: [assetsValue],
          backgroundColor: tailwindColors.success["300"],
          type: "bar",
        },
        {
          label: "Liabilities",
          data: [liabilitiesValue],
          backgroundColor: tailwindColors.error["300"],
          type: "bar",
        },
      ],
    };
  }, [assetsValue, liabilitiesValue, labelFormat]);

  return (
    <div
      className="p-5 lg:p-6 bg-white rounded-lg shadow-[0px_1px_4px_rgba(12,12,13,0.05),0px_1px_4px_rgba(12,12,13,0.10)]
                flex flex-col w-full gap-5 lg:gap-6 h-full"
    >
      {/* Top Section */}
      <div className="w-full inline-flex justify-between items-center">
        <div className="inline-flex items-center gap-2">
          <Image
            src="/icons/networth.svg"
            alt="networth"
            width={32}
            height={32}
            className="flex-shrink-0"
          />
          <div className="flex flex-col">
            <span className="text-neutral-gray-950 text-lg font-medium font-fira leading-7">
              Net Worth
            </span>
            <span className="text-neutral-gray-400 text-xs font-normal font-fira leading-none">
              As on {lastSynced || "N/A"}
            </span>
          </div>
        </div>
        <span className="text-neutral-gray-950 text-3xl md:text-4xl font-normal font-spirits leading-10">
          {CommonUtils.formatCurrency(networthValue)}
        </span>
      </div>

      {/* Assets & Liabilities */}
      <div className="self-stretch inline-flex justify-start items-start gap-3 lg:gap-5">
        <TextGreyBackground
          text={
            <>
              {/* Desktop layout */}
              <span className="hidden sm:inline-flex text-sm font-medium font-fira leading-tight">
                Total Assets - {CommonUtils.formatCurrency(assetsValue)}
              </span>

              {/* Mobile layout */}
              <span className="flex flex-col items-center sm:hidden">
                <span className="font-normal">Total Assets</span>
                <span className="text-base">
                  {CommonUtils.formatCurrency(assetsValue)}
                </span>
              </span>
            </>
          }
          className="flex-1 p-3 bg-success-50 rounded flex justify-center items-center gap-3"
          textClassName="text-neutral-gray-950 text-sm font-medium font-fira leading-tight"
        />
        <TextGreyBackground
          text={
            <>
              {/* Desktop layout */}

              <span className="hidden sm:inline-flex text-sm font-medium font-fira leading-tight">
                Total Liabilities -{" "}
                {CommonUtils.formatCurrency(liabilitiesValue)}
              </span>

              {/* Mobile layout */}
              <span className="flex flex-col items-center sm:hidden">
                <span className="font-normal">Total Liabilities</span>
                <span className="text-base">
                  {CommonUtils.formatCurrency(liabilitiesValue)}
                </span>
              </span>
            </>
          }
          className="flex-1 p-3 bg-error-50 rounded flex justify-center items-center gap-3"
          textClassName="text-neutral-gray-950 text-sm font-medium font-fira leading-tight"
        />
      </div>

      {/* Chart Section */}
      <div className="w-full">
        <BarChart
          labels={chartData.labels}
          datasets={chartData.datasets}
          networth={Number(networthValue)}
        />
      </div>
      <AssistanceDesk
        isHorizontal={true}
        title="To update your financial data"
        customer={customer}
      />
    </div>
  );
}

type NetworthCardProps = {
  totalAssets: number;
  totalLiabilities: number;
  lastSynced: string;
  customer: any;
};

export const formatNumber = (amount: number) => {
  if (amount >= 10000000) {
    return Number((amount / 10000000).toFixed(2)); // in Crores
  } else if (amount >= 100000) {
    return Number((amount / 100000).toFixed(2)); // in Lakhs
  }
  return Number(amount.toFixed(2)); // normal number
};
