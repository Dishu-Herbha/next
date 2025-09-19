"use client";

import clsx from "clsx";
import React, { useMemo } from "react";

type TableCell = string | number | React.ReactNode;

export interface ColumnConfig {
  // id is preferred; if absent we derive one
  readonly id?: string;
  readonly title: string;
  readonly hideOnMobile?: boolean;
  width?: string;
  align?: "left" | "center" | "right";
}

export interface TableRow {
  // id is preferred; if absent we derive one
  readonly id?: string;
  readonly color?: string; // Tailwind color class e.g. "bg-purple-300"
  readonly cells: ReadonlyArray<TableCell>;
}

interface CellStyleConfig {
  readonly columnIndex: number;
  readonly contentMatcher?: (content: any) => boolean;
  readonly className: string;
}

export interface DynamicTableProps {
  headerColor?: string;
  readonly columns: ReadonlyArray<ColumnConfig>;
  readonly rows: ReadonlyArray<TableRow>;
  readonly totalRowConfig?: {
    readonly totalRowId?: string;
    readonly specialColumns?: ReadonlyArray<number>;
    readonly totalRowBgColor?: string;
  };
  readonly headerConfig?: {
    readonly headerRowClassName?: string;
    readonly headerCellClassName?: string;
  };
  readonly cellStyleConfig?: ReadonlyArray<CellStyleConfig>;
  readonly showTitle?: boolean;
}

const baseTh =
  "p-3 font-medium font-fira text-left text-neutral-gray-950 text-xs md:text-base whitespace-nowrap";
const baseTd =
  "p-3 text-neutral-gray-950 font-fira text-left leading-normal text-xs md:text-base whitespace-nowrap";

const hiddenClass = (hide?: boolean): string | undefined =>
  hide ? "hidden sm:table-cell" : undefined;

/** Simple content hash → stable across renders for same content */
const hash = (v: unknown): string => {
  const s = typeof v === "string" ? v : JSON.stringify(v) ?? "";
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h << 5) - h + s.charCodeAt(i);
    h |= 0;
  }
  // base36 for compactness
  return Math.abs(h).toString(36);
};

type HeaderCellProps = Readonly<{
  title: string;
  hide?: boolean;
  customClassName?: string;
}>;
function HeaderCell({ title, hide, customClassName }: HeaderCellProps) {
  return (
    <th
      className={clsx(customClassName || baseTh, hiddenClass(hide))}
      scope="col"
    >
      <div className="justify-start text-neutral-gray-950 text-sm font-medium font-fira leading-tight">
        {title}
      </div>
    </th>
  );
}

type DataCellProps = Readonly<{
  children: React.ReactNode;
  hide?: boolean;
  isFirst?: boolean;
  isTotal?: boolean;
  colIndex?: number;
  specialColumns?: ReadonlyArray<number>;
  cellStyleConfig?: ReadonlyArray<CellStyleConfig>;
  cellContent?: any;
}>;
function DataCell({
  children,
  hide,
  isFirst,
  isTotal,
  colIndex,
  specialColumns,
  cellStyleConfig,
  cellContent,
}: DataCellProps) {
  const isSpecialColumn =
    specialColumns &&
    colIndex !== undefined &&
    specialColumns.includes(colIndex);

  // Check for custom cell styling
  const customCellStyle = cellStyleConfig?.find(
    (config) =>
      config.columnIndex === colIndex &&
      (!config.contentMatcher || config.contentMatcher(cellContent))
  );

  return (
    <td
      className={clsx(
        baseTd,
        isFirst ? "font-medium" : "font-normal",
        hiddenClass(hide)
      )}
    >
      {isFirst ? (
        <div className="self-stretch justify-start text-gray-950 text-sm font-medium font-fira leading-tight">
          {children}
        </div>
      ) : isTotal && isSpecialColumn ? (
        <div className="justify-start text-black text-sm font-semibold font-inter leading-snug">
          {children}
        </div>
      ) : customCellStyle ? (
        <div className={customCellStyle.className}>{children}</div>
      ) : (
        children
      )}
    </td>
  );
}

function withColorSwatch(
  content: React.ReactNode,
  color?: string,
  show?: boolean
) {
  if (!show || !color) return content;
  return (
    <div className="flex items-center gap-2">
      <span
        style={{ backgroundColor: color }}
        className="w-4 h-4 rounded-sm"
        aria-hidden="true"
      />
      <span>{content}</span>
    </div>
  );
}
export default function DynamicTable({
  columns,
  rows,
  totalRowConfig,
  headerConfig,
  cellStyleConfig,
  showTitle = false,
}: Readonly<DynamicTableProps>) {
  const columnKeys = useMemo(
    () =>
      columns.map(
        (c) => c.id ?? `col_${hash({ t: c.title, h: !!c.hideOnMobile })}`
      ),
    [columns]
  );

  const rowKeys = useMemo(
    () =>
      rows.map(
        (r) => r.id ?? `row_${hash({ color: r.color ?? "", cells: r.cells })}`
      ),
    [rows]
  );

  return (
    <div className="overflow-x-auto w-full">
      {" "}
      {showTitle && (
        <div className="text-neutral-950 font-medium font-fira leading-normal text-base py-3">
          Top 3 Contributors
        </div>
      )}
      {/* horizontal scroll */}
      <table className="table-auto w-full border border-separate border-spacing-0 rounded-lg">
        <thead>
          <tr
            className={headerConfig?.headerRowClassName || "bg-blue-brand-50"}
          >
            {columns.map((col, idx) => (
              <HeaderCell
                key={columnKeys[idx]}
                title={col.title}
                hide={col.hideOnMobile}
                customClassName={headerConfig?.headerCellClassName}
              />
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row, rowIdx) => {
            const totalRowId = totalRowConfig?.totalRowId || "total-row";
            const isTotal = row.id === totalRowId;
            const totalRowBgColor =
              totalRowConfig?.totalRowBgColor || "bg-blue-100";

            return (
              <tr
                key={rowKeys[rowIdx]}
                className={clsx(
                  isTotal && totalRowConfig
                    ? totalRowBgColor
                    : "even:bg-neutral-gray-50 odd:bg-white"
                )}
              >
                {columns.map((col, colIdx) => {
                  const cell = row.cells[colIdx] ?? null;
                  const content =
                    colIdx === 0
                      ? withColorSwatch(cell, row.color, true)
                      : cell;

                  return (
                    <DataCell
                      key={`${rowKeys[rowIdx]}-${columnKeys[colIdx]}`}
                      hide={col.hideOnMobile}
                      isFirst={colIdx === 0}
                      isTotal={isTotal && !!totalRowConfig}
                      colIndex={colIdx}
                      specialColumns={totalRowConfig?.specialColumns}
                      cellStyleConfig={cellStyleConfig}
                      cellContent={cell}
                    >
                      {content}
                    </DataCell>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
