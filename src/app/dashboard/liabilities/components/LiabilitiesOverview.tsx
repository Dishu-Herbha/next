import ComplexTable from "@/components/ComplexTable";
import DoughnutChart from "@/components/DoughnutChart-Liabilities";
import { Liability } from "@/models/workbook/model/page2";
import { LiabilityManagement } from "@/models/workbook/model/page3";
import { CommonUtils } from "@/utils/commonUtils";
import { useMemo } from "react";

// Helper function to format currency in Indian numbering system

export default function LiabilitiesOverview({
  managementData,
}: LiabilitiesOverviewProps) {
  // Chart data from workbookPage3 (management data)
  const chartDataMemo = useMemo(() => {
    if (!managementData || !managementData.table) {
      return {
        labels: [],
        datasets: [],
        percentages: [],
        goodTotal: 0,
        badTotal: 0,
        total: 0,
        goodEMI: 0,
        badEMI: 0,
      };
    }

    // Get data from page3 management data
    const goodData = managementData.table.find(
      (item) => item.liability_type === "Good"
    );
    const badData = managementData.table.find(
      (item) => item.liability_type === "Bad"
    );

    const goodTotal = goodData
      ? Number(goodData.current_liability_distribution_outstanding_percentage)
      : 0;
    const badTotal = badData
      ? Number(badData.current_liability_distribution_outstanding_percentage)
      : 0;
    const total = goodTotal + badTotal;

    const goodEMI = goodData
      ? Number(goodData.current_liability_distribution_emi_percentage)
      : 0;
    const badEMI = badData
      ? Number(badData.current_liability_distribution_emi_percentage)
      : 0;

    const goodPercentage =
      total > 0 ? ((goodTotal / total) * 100).toFixed(0) : "0";
    const badPercentage =
      total > 0 ? ((badTotal / total) * 100).toFixed(0) : "0";

    return {
      labels: ["Good Liabilities", "Bad Liabilities"],
      datasets: [
        {
          data: [goodTotal, badTotal],
          backgroundColor: ["#699882", "#B91C1C"], // Green-Brand/400 for good, Error-Red/700 for bad
          borderWidth: 0,
        },
      ],
      percentages: [`${goodPercentage}%`, `${badPercentage}%`],
      goodTotal,
      badTotal,
      total,
      goodEMI,
      badEMI,
    };
  }, [managementData]);

  // Table data from workbookPage3 (management data) but using chart data for current values
  const complexTableData = useMemo(() => {
    if (!managementData || !managementData.table) {
      return { headerRows: [], dataRows: [] };
    }

    const headerRows = [
      {
        columns: [
          {
            id: "asset",
            title: "Asset",
            rowspan: 2,
            variant: "primary" as const,
            position: "first" as const,
          },
          {
            id: "current-liability",
            title: "Current Liability Distribution",
            colspan: 2,
            variant: "warning" as const,
            position: "middle" as const,
          },
          {
            id: "suggested-range",
            title: "Suggested Range",
            colspan: 2,
            variant: "success" as const,
            position: "last" as const,
          },
        ],
      },
      {
        columns: [
          {
            id: "outstanding",
            title: "Outstanding",
            variant: "warning" as const,
            position: "middle" as const,
          },
          {
            id: "emi",
            title: "EMI",
            variant: "warning" as const,
            position: "middle" as const,
          },
          {
            id: "balance",
            title: "Balance",
            variant: "success" as const,
            position: "middle" as const,
          },
          {
            id: "emi-suggested",
            title: "EMI",
            variant: "success" as const,
            position: "last" as const,
          },
        ],
      },
    ];

    // Get suggested ranges from page3 management data
    const goodData = managementData.table.find(
      (item) => item.liability_type === "Good"
    );
    const badData = managementData.table.find(
      (item) => item.liability_type === "Bad"
    );

    const dataRows = [
      {
        id: "good",
        cells: [
          "Good",
          goodData
            ? CommonUtils.formatIndianCurrency(
              Number(
                goodData.current_liability_distribution_outstanding_percentage
              )
            )
            : "₹ 0", // From page3 data
          goodData
            ? CommonUtils.formatIndianCurrency(
              Number(goodData.current_liability_distribution_emi_percentage)
            )
            : "₹ 0", // From page3 data
          goodData ? `₹ ${goodData.suggested_loan_size_range.replace("to", "-")}` : "₹ 0", // From page3 data
          goodData ? `₹ ${goodData.suggested_emi_range.replace("to", "-")}` : "₹ 0", // From page3 data
        ],
      },
      {
        id: "bad",
        cells: [
          "Bad",
          badData
            ? CommonUtils.formatIndianCurrency(
              Number(
                badData.current_liability_distribution_outstanding_percentage
              )
            )
            : "₹ 0", // From page3 data
          badData
            ? CommonUtils.formatIndianCurrency(
              Number(badData.current_liability_distribution_emi_percentage)
            )
            : "₹ 0", // From page3 data
          badData ? `₹ ${badData.suggested_loan_size_range.replace("to", "-")}` : "₹ 0", // From page3 data
          badData ? `₹ ${badData.suggested_emi_range.replace("to", "-")}` : "₹ 0", // From page3 data
        ],
      },
      {
        id: "total",
        cells: [
          "Total",
          managementData.total
            ? CommonUtils.formatIndianCurrency(
              Number(
                managementData.total
                  .current_liability_distribution_outstanding_percentage
              )
            )
            : "₹ 0", // From page3 data
          managementData.total
            ? CommonUtils.formatIndianCurrency(
              Number(
                managementData.total
                  .current_liability_distribution_emi_percentage
              )
            )
            : "₹ 0", // From page3 data
          managementData.total
            ? `₹ ${managementData.total.suggested_loan_size_range.replace("to", "-")}`
            : "₹ 0", // From page3 data
          managementData.total
            ? `₹ ${managementData.total.suggested_emi_range.replace("to", "-")}`
            : "₹ 0", // From page3 data
        ],
        backgroundColor: "bg-gray-100",
      },
    ];

    return { headerRows, dataRows };
  }, [managementData]);

  return (
    <div className="rounded-lg">
      <div className="flex flex-col lg:flex-row gap-5">
        {/* Doughnut Chart */}
        <div className="flex-shrink-0">
          <div className="lg:w-64 w-full h-full p-6 bg-white rounded-lg shadow-[0px_1px_4px_0px_rgba(12,12,13,0.05)] md:shadow-[0px_1px_4px_0px_rgba(12,12,13,0.10)] flex flex-col justify-start items-center gap-8">
            <div className="self-stretch inline-flex justify-start items-center">
              <div className="justify-start text-black/80 text-lg font-medium font-fira leading-7">
                Liabilities
              </div>
            </div>
            <div className="relative flex flex-col justify-center items-center gap-5 w-full">
              {chartDataMemo.labels?.length > 0 && chartDataMemo.total > 0 && (
                <DoughnutChart
                  labels={chartDataMemo.labels}
                  datasets={chartDataMemo.datasets}
                  percentages={chartDataMemo.percentages}
                  showLegend={true}
                  legendPosition="bottom"
                  width="w-32 sm:w-40"
                  height="h-32 sm:h-40"
                />
              )}
            </div>
          </div>
        </div>

        {/* Summary Table */}
        <div className="flex-1 min-w-0">
          <div className="overflow-x-auto">
            <ComplexTable
              dataRows={complexTableData.dataRows}
              className="w-full"
            />
          </div>

          {/* Comments */}
          <div className="self-stretch w-full mt-4 p-5 md:p-3 bg-yellow-50 rounded-lg shadow-[0px_1px_4px_0px_rgba(12,12,13,0.05)] md:shadow-[0px_1px_4px_0px_rgba(12,12,13,0.10)] flex flex-col justify-start items-start gap-1">
            {/* <h5 className="text-gray-950 text-sm md:text-base font-semibold font-fira leading-tight"> */}
            <div className="self-stretch justify-start text-neutral-gray-950 text-base font-medium font-fira leading-normal">
              Comments
            </div>
            <div className="w-full flex flex-col">
              {managementData?.comments?.map((comment, index) => (
                <div
                  key={index}
                  className="flex items-start gap-2 md:gap-3 text-gray-600"
                >
                  <div className="flex-shrink-0 w-1 h-1 bg-gray-600 rounded-full mt-2.5 "></div>
                  <div className="self-stretch justify-start mt-1 text-neutral-gray-600 text-sm font-normal font-fira leading-tight">
                    {comment}
                  </div>
                </div>
              )) || (
                  <div className="flex items-start gap-2 md:gap-3 text-gray-600">
                    <div className="flex-shrink-0 w-1.5 h-1.5 md:w-2 md:h-2 bg-gray-400 rounded-full mt-1.5 md:mt-2"></div>
                    <p className="text-xs md:text-sm font-fira leading-tight md:leading-normal flex-1"></p>
                  </div>
                )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type LiabilitiesOverviewProps = {
  liabilityData: Liability[]; // Keep for backward compatibility, but not used
  managementData: LiabilityManagement | null; // From workbookPage3 for both chart and table
};
