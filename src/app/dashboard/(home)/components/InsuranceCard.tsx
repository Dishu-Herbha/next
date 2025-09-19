import DynamicTable from "@/components/Table";
import TopHeaderCard from "@/components/TopHeaderCard";
import { Insurance } from "@/models/workbook/model/page2";
import { getColorForInsurance } from "@/utils/colorMapperUtils";
import { CommonUtils } from "@/utils/commonUtils";

export default function InsuranceCard({
  title,
  data,
  lastSynced,
}: InsuranceCardProps) {
  // Map insurance data to table rows
  const tableRows =
    data?.map((insurance) => {
      const cleanCategory = insurance.category
        .replace(/\s*insurance\s*/gi, "")
        .trim();
      const color = getColorForInsurance(cleanCategory.toLowerCase());

      return {
        color: color, // Pass color to table for automatic swatch rendering
        cells: [
          cleanCategory, // Insurance Type (swatch will be added automatically)
          CommonUtils.formatCurrency(Number(insurance.value)), // Cover
          CommonUtils.formatCurrency(Number(12000)), // Premium (static for now)
        ],
      };
    }) || [];

  const table: TableProps = {
    title: "Insurance",
    columns: [
      { title: "Insurance Type" },
      { title: "Cover" },
      { title: "Premium" },
    ],
    rows: tableRows,
  };
  return (
    <div className="p-5 md:p-6  bg-white rounded-lg inline-flex flex-col justify-start items-start gap-4 md:gap-5 w-full max-w-full shadow-[0px_1px_4px_rgba(12,12,13,0.05),0px_1px_4px_rgba(12,12,13,0.10)]">
      <TopHeaderCard
        title={title}
        lastSynced={lastSynced}
        image="insurance-title.svg"
      />

      {!table.columns?.length || !table.rows?.length ? (
        <div className="w-full flex justify-center items-center py-6 text-gray-400">
          No data available
        </div>
      ) : (
        <DynamicTable columns={table.columns} rows={table.rows} />
      )}
    </div>
  );
}

type InsuranceCardProps = {
  title: string;
  lastSynced: string;
  data: Insurance[];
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
