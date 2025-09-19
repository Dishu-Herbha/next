"use client";
import { getColorForAsset } from "@/utils/colorMapperUtils";
import React from "react";

interface ApiPieItem {
  particular: string;
  percentage: string;
}

interface AssetPortfolioProps {
  assets: ApiPieItem[];
}

export default function AssetPortfolio({ assets }: AssetPortfolioProps) {
  const mappedAssets =
    assets?.map((item) => ({
      label: item.particular,
      value: `${item.percentage}%`,
      color: getColorForAsset(item.particular),
    })) || [];

  return (
    <div className="p-5 bg-white rounded-lg outline outline-1 outline-offset-[-1px] outline-gray-200 flex flex-col gap-3">
      <h3 className="text-base font-medium text-neutral-gray-950 font-fira leading-normal">
        Total Asset Portfolio
      </h3>
      <ul className="space-y-2">
        {mappedAssets.map((a, idx) => (
          <li key={idx} className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-1">
              <span className={`w-1 h-4 rounded-sm ${a.color}`} />
              <span className="text-neutral-gray-950 text-sm font-normal font-fira leading-tight">
                {a.label}
              </span>
            </div>
            <span className="font-medium text-neutral-gray-950 text-sm font-fira leading-tight">
              {a.value}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
