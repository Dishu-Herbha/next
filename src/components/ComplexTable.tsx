"use client";

import React from "react";
import clsx from "clsx";

interface ComplexTableColumn {
  id: string;
  title: string;
  colspan?: number;
  rowspan?: number;
  variant?: "primary" | "secondary" | "success" | "warning" | "default";
  position?: "first" | "last" | "middle";
  customClassName?: string; // Allow custom CSS classes for edge cases
}

interface ComplexTableHeaderRow {
  columns: ComplexTableColumn[];
}

interface ComplexTableDataRow {
  id?: string;
  cells: (string | number | React.ReactNode)[];
  backgroundColor?: string;
  textColor?: string;
}

interface ComplexTableProps {
  dataRows: ComplexTableDataRow[];
  className?: string;
}

export default function ComplexTable({
  dataRows,
  className,
}: ComplexTableProps) {
  return (
    <div className={clsx("w-full overflow-x-auto", className)}>
      <div className="w-full min-w-max rounded-lg shadow-[0px_1px_4px_0px_rgba(12,12,13,0.10)] border border-gray-300 overflow-hidden bg-white">
        <table className="w-full border-collapse">
          <thead>
            {/* First header row */}
            <tr>
              <th
                rowSpan={2}
                className="w-20 min-w-20 p-3 bg-blue-100 border-b border-r border-gray-300 text-center"
              >
                <div className="text-gray-950 text-sm font-medium font-fira leading-tight whitespace-nowrap">
                  Asset
                </div>
              </th>
              <th
                colSpan={2}
                className="p-3 bg-yellow-50 border-b border-r border-gray-300 text-center"
              >
                <div className="text-gray-950 text-sm font-medium font-fira leading-tight whitespace-nowrap">
                  Current Liability Distribution
                </div>
              </th>
              <th
                colSpan={2}
                className="p-3 bg-green-100 border-b border-gray-300 text-center"
              >
                <div className="text-gray-950 text-sm font-medium font-fira leading-tight whitespace-nowrap">
                  Suggested Range
                </div>
              </th>
            </tr>
            {/* Second header row */}
            <tr>
              <th className="p-3 bg-yellow-50 border-b border-r border-gray-300 text-center min-w-40">
                <div className="text-gray-950 text-sm font-medium font-fira leading-tight whitespace-nowrap">
                  Outstanding
                </div>
              </th>
              <th className="p-3 bg-yellow-50 border-b border-r border-gray-300 text-center min-w-40">
                <div className="text-gray-950 text-sm font-medium font-fira leading-tight whitespace-nowrap">
                  EMI
                </div>
              </th>
              <th className="p-3 bg-green-100 border-b border-r border-gray-300 text-center min-w-48">
                <div className="text-gray-950 text-sm font-medium font-fira leading-tight whitespace-nowrap">
                  Balance
                </div>
              </th>
              <th className="p-3 bg-green-100 border-b border-gray-300 text-center min-w-44">
                <div className="text-gray-950 text-sm font-medium font-fira leading-tight whitespace-nowrap">
                  EMI
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {dataRows.map((row, rowIdx) => {
              const isTotal = row.id === "total";
              const isLastRow = rowIdx === dataRows.length - 1;
              const bgColor = rowIdx % 2 === 0 ? "bg-white" : "bg-gray-50";

              return (
                <tr
                  key={row.id || `data-row-${rowIdx}`}
                  className={clsx("h-12", bgColor)}
                >
                  {/* Asset cell */}
                  <td
                    className={clsx(
                      "w-20 min-w-20 p-3 border-gray-300 text-center",
                      isLastRow && "rounded-bl-lg"
                    )}
                  >
                    <div
                      className={clsx(
                        "text-gray-950 font-fira leading-tight whitespace-nowrap",
                        isTotal
                          ? "text-base font-medium"
                          : "text-sm font-medium"
                      )}
                    >
                      {row.cells[0]}
                    </div>
                  </td>

                  {/* Outstanding cell */}
                  <td className="p-3 border-gray-300 text-center min-w-40">
                    <div
                      className={clsx(
                        "text-gray-950 font-fira leading-tight whitespace-nowrap",
                        isTotal
                          ? "text-base font-medium"
                          : "text-sm font-normal"
                      )}
                    >
                      {row.cells[1]}
                    </div>
                  </td>

                  {/* EMI cell */}
                  <td className="p-3 text-center min-w-40">
                    <div
                      className={clsx(
                        "text-gray-950 font-fira leading-tight whitespace-nowrap",
                        isTotal
                          ? "text-base font-medium"
                          : "text-sm font-normal"
                      )}
                    >
                      {row.cells[2]}
                    </div>
                  </td>

                  {/* Balance cell */}
                  <td className="p-3 bg-green-50 text-center min-w-48">
                    <div
                      className={clsx(
                        "text-gray-950 font-fira leading-tight text-center truncate max-w-full",
                        isTotal
                          ? "text-base font-medium"
                          : "text-sm font-normal"
                      )}
                    >
                      {row.cells[3]}
                    </div>
                  </td>

                  {/* EMI Suggested cell */}
                  <td
                    className={clsx(
                      "p-3 bg-green-50 text-center min-w-44",
                      isLastRow && "rounded-br-lg"
                    )}
                  >
                    <div
                      className={clsx(
                        "text-gray-950 font-fira leading-tight text-center truncate max-w-full",
                        isTotal
                          ? "text-base font-medium"
                          : "text-sm font-normal"
                      )}
                    >
                      {row.cells[4]}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Helper function to create liability distribution table structure
export const createLiabilityDistributionTable = () => {
  const headerRows: ComplexTableHeaderRow[] = [
    {
      columns: [
        {
          id: "asset",
          title: "Asset",
          rowspan: 2,
          variant: "primary",
          position: "first",
        },
        {
          id: "current-liability",
          title: "Current Liability Distribution",
          colspan: 2,
          variant: "warning",
          position: "middle",
        },
        {
          id: "suggested-range",
          title: "Suggested Range",
          colspan: 2,
          variant: "success",
          position: "last",
        },
      ],
    },
    {
      columns: [
        {
          id: "outstanding",
          title: "Outstanding",
          variant: "warning",
          position: "middle",
        },
        {
          id: "emi",
          title: "EMI",
          variant: "warning",
          position: "middle",
        },
        {
          id: "balance",
          title: "Balance",
          variant: "success",
          position: "middle",
        },
        {
          id: "emi-suggested",
          title: "EMI",
          variant: "success",
          position: "last",
        },
      ],
    },
  ];

  return { headerRows };
};
