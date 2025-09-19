import DynamicTable from "@/components/Table";
import { Liability } from "@/models/workbook/model/page2";
import { CommonUtils } from "@/utils/commonUtils";
import { useMemo } from "react";

export default function LiabilitiesTable({ data }: LiabilitiesTableProps) {
  // const getStatusColor = (interestRate: number) => {
  //   return interestRate <= 12 ? "#10B981" : "#EF4444"; // Green for good, red for bad
  // };

  const getStatusText = (liabilityCategory: string) => {
    // Use the liability_category field directly from the data
    // Capitalize first letter to match our styling (Good/Bad)
    if (liabilityCategory) {
      return (
        liabilityCategory.charAt(0).toUpperCase() +
        liabilityCategory.slice(1).toLowerCase()
      );
    } else {
      return "";
    }
  };

  const tableData = useMemo(() => {
    const columns = [
      { title: "Liabilities" },
      { title: "Category" },
      { title: "Tenure Completed in Months" },
      { title: "Pending Months" },
      { title: "Outstanding Balance" },
      { title: "EMI" },
      { title: "Interest Rate" },
    ];

    const rows = data.map((liability, index) => {
      return {
        id: `liability-${index}`,
        // color: getStatusColor(interestRate),
        cells: [
          liability.liability,
          getStatusText(liability.liability_category), // Use the liability_category field
          liability.account_age_in_months || "-",
          liability.pending_months || "-",
          CommonUtils.formatIndianCurrency(
            Number(liability.outstanding_amount)
          ),
          CommonUtils.formatIndianCurrency(Number(liability.emi)),
          liability.interest_rate.includes("%")
            ? liability.interest_rate
            : `${liability.interest_rate}%`,
        ],
      };
    });

    // Add total row
    rows.push({
      id: "total-row",
      cells: [
        "Total",
        "",
        "",
        "",
        CommonUtils.formatIndianCurrency(
          data.reduce((sum, item) => sum + Number(item.outstanding_amount), 0)
        ),
        CommonUtils.formatIndianCurrency(
          data.reduce((sum, item) => sum + Number(item.emi), 0)
        ),
        "",
      ],
    });

    return { columns, rows };
  }, [data]);

  return (
    <div className="bg-transparent rounded-lg">
      <DynamicTable
        columns={tableData.columns}
        rows={tableData.rows}
        totalRowConfig={{
          totalRowId: "total-row",
          specialColumns: [4, 5], // Outstanding Balance and EMI columns
          totalRowBgColor: "bg-blue-100",
        }}
        headerConfig={{
          headerRowClassName: "bg-blue-100",
          headerCellClassName:
            "p-3 font-medium font-fira text-left text-neutral-gray-950 text-xs md:text-base whitespace-nowrap",
        }}
        cellStyleConfig={[
          {
            columnIndex: 1, // Category column
            contentMatcher: (content) => content === "Good",
            className:
              "self-stretch justify-start text-success-600 text-sm font-medium font-fira leading-tight",
          },
          {
            columnIndex: 1, // Category column
            contentMatcher: (content) => content === "Bad",
            className:
              "self-stretch justify-start text-red-600 text-sm font-medium font-fira leading-tight",
          },
          {
            columnIndex: 2, // Tenure Completed in Months
            className:
              "self-stretch justify-start text-neutral-gray-950 text-sm text-base font-normal font-fira leading-normal",
          },
          {
            columnIndex: 3, // Pending Months
            className:
              "justify-start text-neutral-gray-950 text-sm font-medium font-fira leading-tight",
          },
          {
            columnIndex: 4, // Outstanding Balance
            className:
              "justify-start text-neutral-gray-950 text-sm font-normal font-fira leading-tight",
          },
          {
            columnIndex: 5, // EMI
            className:
              "self-stretch justify-start text-neutral-gray-950 text-sm font-normal font-fira leading-tight",
          },
          {
            columnIndex: 6, // Interest Rate
            className:
              "justify-start text-neutral-gray-950 text-sm font-normal font-fira leading-tight",
          },
        ]}
      />
    </div>
  );
}

type LiabilitiesTableProps = {
  data: Liability[];
};
