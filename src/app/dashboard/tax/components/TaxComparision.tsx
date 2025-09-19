"use client";

import React from "react";

interface TaxRow {
  label: string;
  oldRegime: number;
  newRegime: number;
  bgColor?: string;
}

interface TaxComparisonProps {
  title: string;
  idealOldRegimeForYou?: boolean;
  rows: TaxRow[];
}

export const TaxComparison: React.FC<TaxComparisonProps> = ({
  title,
  idealOldRegimeForYou = false,
  rows,
}) => {
  return (
    <div className="overflow-x-auto w-full">
      <div className="self-stretch h-full rounded-lg shadow-[0px_1px_4px_rgba(12,12,13,0.05),0px_1px_4px_rgba(12,12,13,0.10)] inline-flex md:flex flex-col">
        {/* Header */}
        <div className="self-stretch h-24 bg-blue-50 rounded-tl-lg rounded-tr-lg outline outline-1 outline-offset-[-1px] outline-gray-200  inline-flex justify-start items-center overflow-hidden">
          <div className="w-48 flex-1 self-stretch px-4 border-r border-gray-200 flex justify-start items-center gap-2.5">
            <div className="flex-1 text-gray-800 text-base font-medium font-fira leading-normal">
              {title}
            </div>
          </div>

          <div className="w-44 self-stretch px-3 relative border-t border-b border-r border-gray-200 inline-flex flex-col justify-center items-center gap-1">
            <div className="text-gray-800 text-base font-medium font-fira leading-normal">
              Old Regime
            </div>
            {idealOldRegimeForYou && (
              <div className="w-44 px-3 py-1 absolute left-0 top-0 bg-green-600 inline-flex justify-center items-center gap-2.5">
                <div className="text-white text-xs font-medium font-fira leading-none">
                  IDEAL FOR YOU
                </div>
              </div>
            )}
          </div>

          <div className="w-44 self-stretch px-3 relative border-t border-b border-gray-200 inline-flex flex-col justify-center items-center gap-1">
            <div className="text-gray-800 text-base font-medium font-fira leading-normal">
              New Regime
            </div>
            {!idealOldRegimeForYou && (
              <div className="w-44 px-3 py-1 absolute left-0 top-0 bg-green-600 inline-flex justify-center items-center gap-2.5">
                <div className="text-white text-xs font-medium font-fira leading-none">
                  IDEAL FOR YOU
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Rows */}
        {rows.map((row, index) => {
          const isEven = index % 2 === 0;
          const baseBg = row.bgColor
            ? row.bgColor
            : isEven
            ? "bg-white"
            : "bg-gray-50";
          const roundedBottom =
            index === rows.length - 1 ? "rounded-bl-lg rounded-br-lg" : "";
          return (
            <div
              key={index}
              className={`self-stretch flex-1 py-3 ${baseBg} ${roundedBottom} inline-flex justify-start items-start overflow-hidden`}
            >
              <div className="flex-1 pl-4 pr-4 flex justify-start items-center gap-3">
                <div className="text-gray-800 text-sm font-normal font-fira leading-tight">
                  {row.label}
                </div>
              </div>

              <div className="w-44 px-3 flex justify-center items-center gap-3">
                <div className="text-gray-800 text-sm font-medium font-fira leading-tight">
                  ₹ {row.oldRegime.toLocaleString("en-IN")}
                </div>
              </div>

              <div className="w-44 px-3 flex justify-center items-center gap-2.5">
                <div className="text-gray-800 text-sm font-medium font-fira leading-tight">
                  ₹ {row.newRegime.toLocaleString("en-IN")}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
