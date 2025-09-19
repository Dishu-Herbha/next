"use client";

import clsx from "clsx";
import React from "react";

type TableCell = string | number | React.ReactNode;

interface ColumnConfig {
  title: React.ReactNode;
  hideOnMobile?: boolean;
}

interface TableRow {
  color?: string;
  cells: TableCell[];
}

interface TotalsRow {
  current_value?: string | number;
  sip?: string | number;
  fund_evaluation_score?: string | number;
  fund_evaluation_quality?: string | number;
  excess_annual_commission?: string | number;
}

interface MutualFundTableProps {
  columns: ColumnConfig[];
  rows: TableRow[];
  totals?: TotalsRow;
}

export default function MutualFundTable({
  columns,
  rows,
  totals,
}: MutualFundTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="table-auto border-collapse rounded-lg overflow-hidden min-w-max w-full">
        <thead>
          <tr className="bg-blue-100">
            {columns.map((col, idx) => (
              <th
                key={idx}
                className={clsx(
                  "p-3 text-left text-sm font-medium text-neutral-gray-950 font-fira leading-tight",
                  col.hideOnMobile && "hidden sm:table-cell",
                  idx === 0 && "w-[300px]",
                  idx === 3 && "w-[180px]",
                  idx === 7 && "w-[90px]"
                )}
              >
                {col.title}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row, rowIdx) => (
            <tr
              key={rowIdx}
              className={rowIdx % 2 === 0 ? "bg-white" : "bg-neutral-gray-50"}
            >
              {row.cells.map((cell, colIdx) => {
                const colConfig = columns[colIdx];
                const isHidden = colConfig?.hideOnMobile;

                let cellClasses = "p-3";

                if (colIdx === 0) {
                  cellClasses +=
                    " text-neutral-gray-950 text-sm font-medium font-fira leading-tight";
                } else if (colIdx === 1 && typeof cell === "string") {
                  cellClasses +=
                    cell === "Regular"
                      ? " text-error-600 text-sm font-medium font-fira leading-tight"
                      : " text-success-700 text-sm font-medium font-fira leading-tight";
                } else if ([2, 3].includes(colIdx)) {
                  cellClasses +=
                    " text-neutral-gray-500 text-sm font-normal font-fira leading-tight";
                } else if (colIdx === 4) {
                  cellClasses +=
                    " text-neutral-gray-950 text-sm font-medium font-fira leading-tight";
                } else if (colIdx === 5) {
                  cellClasses +=
                    " text-neutral-gray-950 text-base font-normal font-fira leading-normal";
                } else if (colIdx === 6) {
                  cellClasses +=
                    " text-neutral-gray-950 text-sm font-normal font-fira leading-tight";
                } else if (colIdx === 8) {
                  cellClasses +=
                    " text-neutral-gray-950 text-sm font-medium font-fira leading-tight";
                }

                // BADGES for column 7 (Quality)
                if (colIdx === 7 && typeof cell === "string") {
                  const badgeBase =
                    "px-1 py-1.5 rounded-md text-xs font-medium inline-block font-fira leading-none w-full text-center";
                  if (cell.toUpperCase() === "LOW")
                    return (
                      <td key={colIdx} className="p-3">
                        <span
                          className={`${badgeBase} bg-error-100 text-error-600`}
                        >
                          {cell}
                        </span>
                      </td>
                    );
                  if (cell.toUpperCase() === "MEDIUM")
                    return (
                      <td key={colIdx} className="p-3">
                        <span
                          className={`${badgeBase} bg-warning-yellow-100`}
                          style={{ color: "#B48409" }}
                        >
                          {cell}
                        </span>
                      </td>
                    );
                  if (cell.toUpperCase() === "HIGH")
                    return (
                      <td key={colIdx} className="p-3">
                        <span
                          className={`${badgeBase} bg-success-100 text-success-700`}
                        >
                          {cell}
                        </span>
                      </td>
                    );
                }

                return (
                  <td
                    key={colIdx}
                    className={clsx(
                      cellClasses,
                      isHidden && "hidden sm:table-cell"
                    )}
                  >
                    {colIdx === 0 && row.color ? (
                      <div className="flex items-center gap-2">
                        <span
                          className={clsx("w-4 h-4 rounded-sm", row.color)}
                          aria-hidden="true"
                        />
                        <span>{cell}</span>
                      </div>
                    ) : (
                      cell
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>

        {totals && (
          <tfoot>
            <tr className="bg-blue-100 font-semibold">
              {columns.map((_, idx) => {
                let value: TableCell = "";

                switch (idx) {
                  case 0:
                    value = "Total";
                    break;
                  case 4:
                    value = totals.current_value ?? "";
                    break;
                  case 5:
                    value = totals.sip ?? "";
                    break;
                  case 6:
                    value = totals.fund_evaluation_score ?? "";
                    break;
                  case 8:
                    value = totals.excess_annual_commission ?? "";
                    break;
                }

                return (
                  <td
                    key={idx}
                    className="p-3 text-base  font-medium text-neutral-gray-950 leading-normal whitespace-nowrap"
                  >
                    {value}
                  </td>
                );
              })}
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  );
}
