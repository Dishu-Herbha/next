"use client";

import clsx from "clsx";
import { DynamicTableProps } from "./Table";

function ConfigTable({ columns, rows, headerColor }: DynamicTableProps) {
  const getAlignmentClass = (align?: "left" | "center" | "right") => {
    switch (align) {
      case "right":
        return "text-right";
      case "center":
        return "text-center";
      default:
        return "text-left";
    }
  };

  return (
    <div className="w-full border border-gray-200 rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-[700px] md:w-full border-collapse table-auto">
          <thead>
            <tr style={{ backgroundColor: headerColor || "#F6F9FF" }}>
              {columns.map((col, idx) => (
                <th
                  key={idx}
                  style={{ width: col.width }}
                  className={clsx(
                    "px-6 py-3 font-medium text-neutral-gray-950 text-sm leading-tight whitespace-nowrap overflow-hidden",
                    getAlignmentClass(col.align),
                    col.hideOnMobile && "hidden sm:table-cell"
                  )}
                  scope="col"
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
                className={clsx(
                  rowIdx % 2 === 0 ? "bg-white" : "bg-neutral-gray-50"
                )}
              >
                {row.cells.map((cell, colIdx) => {
                  const colConfig = columns[colIdx];
                  return (
                    <td
                      key={colIdx}
                      className={clsx(
                        "px-6 py-3 text-neutral-gray-950 text-sm",
                        getAlignmentClass(colConfig.align),
                        colConfig.hideOnMobile && "hidden sm:table-cell"
                      )}
                    >
                      <div className="truncate justify-start text-neutral-gray-800 text-sm font-normal font-fira leading-tight">
                        {cell}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ConfigTable;
