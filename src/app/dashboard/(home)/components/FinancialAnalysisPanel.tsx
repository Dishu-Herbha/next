import * as React from "react";
import {
  mapFinancialAnalysisData,
  KPIItem,
} from "@/utils/financialAnalysisMapper";
import { FinancialAnalysisData } from "@/models/financial-analysis/types";
import {
  formatIndianCurrency,
  formatIndianCurrencyWithSpacing,
} from "@/utils/currencyFormatter";
import KpiRangeCard from "./financial_analysis/KpiRangeCard";

import Dropdown from "./Dropdown";
import Tabs, { TabItem } from "./financial_analysis/Tabs";

const TABS: TabItem[] = [
  { key: "emergency", label: "Emergency Planning" },
  { key: "expense", label: "Expense and Liability Management" },
  { key: "asset", label: "Asset Allocation" },
];

function cn(...xs: Array<string | false | null | undefined>) {
  return xs.filter(Boolean).join(" ");
}

interface FinancialAnalysisPanelProps {
  data: FinancialAnalysisData;
}

export default function FinancialAnalysisPanel({
  data,
}: FinancialAnalysisPanelProps) {
  const [tab, setTab] = React.useState<string>("expense");

  const mappedData = React.useMemo(() => {
    if (!data) return null;
    return mapFinancialAnalysisData(data);
  }, [data]);

  const items = React.useMemo(() => {
    if (!mappedData) return [];

    switch (tab) {
      case "expense":
        return mappedData.expenseManagement;
      case "emergency":
        return mappedData.emergencyPlanning;
      case "asset":
        return mappedData.assetAllocation;
      default:
        return [];
    }
  }, [tab, mappedData]);

  return (
    <section className="w-full h-full p-5 md:p-6 bg-neutral-gray-white rounded-lg md:shadow-[0px_1px_4px_0px_rgba(12,12,13,0.05)] shadow-[0px_1px_4px_0px_rgba(12,12,13,0.10)] inline-flex flex-col justify-start items-start gap-5">
      {/* Header */}
      <div className="self-stretch flex flex-col justify-start items-start gap-3 md:gap-2">
        <div className="self-stretch justify-start text-neutral-gray-950 text-lg font-medium font-fira leading-7">
          Financial Analysis
        </div>
        {/* Desktop: Tabs, Mobile: Dropdown */}
        <div className="hidden md:block w-full">
          <Tabs items={TABS} value={tab} onChange={setTab} />
        </div>
        <div className="block md:hidden w-full">
          <Dropdown value={tab} onChange={setTab} options={TABS} />
        </div>
      </div>

      {/* Content */}
      {items.length === 0 ? (
        <div className="text-sm text-neutral-gray-500">
          No data available for &quot;{TABS.find((t) => t.key === tab)?.label}
          &quot;.
        </div>
      ) : (
        <div className="self-stretch flex flex-col justify-start items-start gap-4">
          {/* Mobile: List layout, Desktop: Grid layout */}
          {/* Mobile List View */}
          <div className="md:hidden self-stretch flex flex-col justify-start items-start gap-4">
            {items.map((kpi: KPIItem) => {
              const isPositive = kpi.color === "#26A670";

              // Format values in Indian notation (L, Cr, etc.)
              const formatValue = (value: number) => {
                return formatIndianCurrency(value);
              };

              return (
                <div
                  key={kpi.title}
                  className={cn(
                    "w-full p-3 rounded-lg shadow-[0px_1px_4px_0px_rgba(12,12,13,0.10)] flex flex-col gap-3",
                    isPositive ? "bg-green-50" : "bg-red-50"
                  )}
                >
                  {/* Title */}
                  <div className="text-neutral-gray-950 text-sm font-medium font-fira leading-tight">
                    {kpi.title.replace("Linked", "")}
                  </div>

                  {/* Row with aligned labels and values */}
                  <div className="flex flex-col gap-1">
                    {/* Labels Row - Aligned horizontally */}
                    <div className="flex flex-row gap-4">
                      <div className="flex-1 text-neutral-gray-500 text-xs font-normal font-fira leading-tight">
                        Actual Value
                      </div>
                      <div className="flex-1 text-neutral-gray-500 text-xs font-normal font-fira leading-tight">
                        Ideal
                      </div>
                    </div>

                    {/* Values Row - Aligned with baseline */}
                    <div className="flex flex-row gap-4 items-center">
                      <div className="flex-1">
                        <div
                          className={cn(
                            isPositive ? "text-success-600" : "text-error-600",
                            "text-xl font-normal font-spirits leading-tight"
                          )}
                        >
                          {formatValue(kpi.actual)}
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="text-neutral-gray-600 text-sm font-medium font-fira leading-tight">
                          {tab === "emergency"
                            ? formatValue(kpi.idealValue)
                            : `${formatValue(kpi.minIdeal)} - ${formatValue(
                                kpi.maxIdeal
                              )}`}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop Grid View */}
          <div className="hidden md:flex self-stretch flex-col justify-start items-start gap-4">
            {/* Create rows of 2 items each */}
            {Array.from(
              { length: Math.ceil(items.length / 2) },
              (_, rowIndex) => {
                const startIndex = rowIndex * 2;
                const rowItems = items.slice(startIndex, startIndex + 2);
                const isLastRow = rowIndex === Math.ceil(items.length / 2) - 1;
                const isOddTotal = items.length % 2 === 1;
                const isLastItemAlone =
                  isLastRow && isOddTotal && rowItems.length === 1;

                return (
                  <div
                    key={rowIndex}
                    className="self-stretch inline-flex justify-start items-stretch gap-4 min-h-[200px]"
                  >
                    {rowItems.map((kpi: KPIItem, itemIndex) => {
                      const isPositive = kpi.color === "#26A670";
                      const isLastItemInOddRow =
                        isLastItemAlone && itemIndex === 0;

                      // Format values in Indian notation (L, Cr, etc.)
                      const formatValue = (value: number) => {
                        return formatIndianCurrencyWithSpacing(value, {
                          suffixSpacing: {
                            Cr: false,
                            K: false,
                            L: false,
                          },
                        });
                      };

                      return (
                        <div
                          key={kpi.title}
                          className={isLastItemInOddRow ? "w-full" : "flex-1"}
                        >
                          <KpiRangeCard
                            title={kpi.title.replace("Linked", "")}
                            actual={kpi.actual}
                            minIdeal={kpi.minIdeal}
                            maxIdeal={kpi.maxIdeal}
                            ideal={kpi.idealValue}
                            tab={tab}
                            format={formatValue}
                            classes={{
                              bg: isPositive ? "bg-green-50" : "bg-red-50",
                              root: "",
                              title:
                                "text-neutral-gray-950 text-sm font-medium font-fira leading-tight",
                              actualValue: cn(
                                isPositive
                                  ? "text-success-600"
                                  : "text-error-600",
                                "text-3xl",
                                "leading-tight",
                                "font-normal",
                                "leading-9",
                                "font-spirits"
                              ),
                            }}
                          />
                        </div>
                      );
                    })}
                  </div>
                );
              }
            )}
          </div>
        </div>
      )}
    </section>
  );
}
