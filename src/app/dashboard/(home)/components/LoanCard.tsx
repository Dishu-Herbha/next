import DoughnutChart from "@/components/DoughnutChart";
import DynamicTable from "@/components/Table";
import TopHeaderCard from "@/components/TopHeaderCard";
import { Liability } from "@/models/workbook/model/page2";
import { getColorForLoan } from "@/utils/colorMapperUtils";
import { TableUtils } from "@/utils/tableUtil";
import { useMemo } from "react";

export default function LoanCard({ title, lastSynced, data }: LoanCardProps) {
  const top3Data = useMemo(() => {
    return [...data].sort((a, b) => Number(b.emi) - Number(a.emi)).slice(0, 3);
  }, [data]);

  const chartDataMemo = useMemo(() => {
    const rawData = top3Data.map((item) => Number(item.outstanding_amount));
    const rawLabels = top3Data.map((item) =>
      item.liability.replace(" Loan", "")
    );
    const total = rawData.reduce((sum, val) => sum + val, 0);
    const backgroundColors = rawLabels.map((label) =>
      getColorForLoan(label.toLowerCase())
    );

    return {
      labels: rawLabels,

      datasets: [
        {
          data: rawData,
          backgroundColor: backgroundColors,
          borderWidth: 0,
        },
      ],
      percentages: rawData.map((val) =>
        total > 0 ? ((val / total) * 100).toFixed(0) + "%" : "0%"
      ),
    };
  }, [top3Data]);

  const table: TableProps = {
    title: "Liabilities",
    columns: [
      { title: "Loan Type" },
      { title: "Loan amount" },
      { title: "EMI" },
      { title: "Rate of Interest" },
    ],
    rows: TableUtils.createLoanRows(top3Data),
  };

  return (
    <div className="p-5 md:p-6 bg-white rounded-lg inline-flex flex-col justify-start items-start gap-4 md:gap-5 w-full max-w-full">
      <TopHeaderCard
        title={title}
        lastSynced={lastSynced}
        image="loans.svg"
        link="dashboard/liabilities"
      />

      {chartDataMemo.labels?.length > 0 &&
        chartDataMemo.datasets?.length > 0 && (
          <DoughnutChart
            labels={chartDataMemo.labels}
            datasets={chartDataMemo.datasets}
            percentages={chartDataMemo.percentages}
            showLegend={true}
          />
        )}

      {!table.columns?.length || !table.rows?.length ? (
        <div className="w-full flex justify-center items-center py-6 text-gray-400">
          No data available
        </div>
      ) : (
        <DynamicTable
          columns={table.columns}
          rows={table.rows}
          showTitle={true}
        />
      )}
    </div>
  );
}

type LoanCardProps = {
  title: string;
  lastSynced: string;
  data: Liability[];
};

type TableProps = {
  title: string;
  columns: {
    title: string;
    hideOnMobile?: boolean;
  }[];
  rows: {
    color?: string;
    cells: (string | number | React.ReactNode)[];
  }[];
};
