"use client";

import React from "react";

export type TableColumn = {
  title: string;
  key: string;
  className?: string; // optional for custom styling
};

export type TableRow = {
  [key: string]: string | number | React.ReactNode;
  isFooter?: boolean; // flag for footer row
};

interface TableProps {
  columns: TableColumn[];
  data: TableRow[];
}

export default function Table({ columns, data }: TableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200 border">
        <thead className="bg-gray-50">
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                className={`px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider ${
                  col.className || ""
                }`}
              >
                {col.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {data.map((row, index) => (
            <tr
              key={index}
              className={row.isFooter ? "font-bold bg-gray-100" : ""}
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={`px-6 py-4 whitespace-nowrap text-sm text-gray-700 ${
                    col.className || ""
                  }`}
                >
                  {row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
