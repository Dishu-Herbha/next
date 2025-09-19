"use client";

import clsx from "clsx";
import React, { useMemo } from "react";

type TableCell = string | number | React.ReactNode;

export type TableColumn = {
  title: React.ReactNode;
  hideOnMobile?: boolean;
};

export type TableRow = {
  cells: TableCell[];
  isFooter?: boolean;
  color?: string; // optional background
};

interface StyledTableProps {
  columns: TableColumn[];
  rows: TableRow[];
}

export default function StyledTable({ columns, rows }: StyledTableProps) {
  const columnKeys = useMemo(
    () => columns.map((c, idx) => String(c.title) + idx),
    [columns]
  );

  const rowKeys = useMemo(() => rows.map((_, idx) => idx.toString()), [rows]);

  const hiddenClass = (hide?: boolean) => (hide ? "hidden sm:table-cell" : "");

  function DataCell({
    children,
    isFirst,
    isFooter,
    hide,
  }: {
    children: React.ReactNode;
    isFirst?: boolean;
    isFooter?: boolean;
    hide?: boolean;
  }) {
    const baseTd = "p-3 text-left whitespace-nowrap";
    const widthClass = isFirst ? "min-w-[300px] w-[300px]" : "";
    const alignClass = isFirst ? "text-left" : "text-center";
    const classes = isFooter
      ? "text-black text-base font-medium font-fira leading-normal"
      : isFirst
        ? "text-neutral-gray-950 text-sm font-normal font-fira leading-tight"
        : "text-neutral-gray-950 text-sm font-normal font-fira leading-tight";

    return (
      <td
        className={clsx(
          baseTd,
          classes,
          widthClass,
          alignClass,
          hide ? "hidden sm:table-cell" : ""
        )}
      >
        {children}
      </td>
    );
  }

  return (
    <div className="w-full">
      <div className="rounded-lg overflow-x-auto border outline-neutral-gray-200 outline-offset-[0.50px]">
        <table className="w-full border-separate border-spacing-0">
          <thead>
            <tr className="bg-gray-100">
              {columns.map((col, idx) => (
                <th
                  key={columnKeys[idx]}
                  scope="col"
                  className={clsx(
                    "text-neutral-gray-950 text-sm font-medium font-fira leading-tight px-6 py-4 bg-blue-brand-50",
                    hiddenClass(col.hideOnMobile),
                    idx === 0
                      ? "text-left min-w-[180px] w-[180px]"
                      : "text-center"
                  )}
                >
                  {col.title}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIdx) => {
              const isFooter = row.isFooter;
              return (
                <tr
                  key={rowKeys[rowIdx]}
                  className={clsx(
                    row.color,
                    !isFooter
                      ? rowIdx % 2 === 0
                        ? "bg-white"
                        : "bg-gray-50"
                      : "bg-gray-100"
                  )}
                >
                  {row.cells.map((cell, cellIdx) => (
                    <DataCell
                      key={`${rowKeys[rowIdx]}-${cellIdx}`}
                      isFirst={cellIdx === 0}
                      isFooter={isFooter}
                    >
                      {cell}
                    </DataCell>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
