import * as React from "react";

type ClassOverrides = {
  bg?: string;
  title?: string;
  label?: string;
  actualValue?: string;
  idealValue?: string;
  root?: string;
};

export type KpiRangeCardProps = {
  title: React.ReactNode;
  actual: number;
  ideal: number;
  tab: string;
  minIdeal: number;
  maxIdeal: number;
  currency?: string; // default: ₹
  unit?: string; // default: L
  decimals?: number; // default: 1
  actualLabel?: string; // default: "Actual Value"
  idealLabel?: string; // default: "Ideal"
  format?: (n: number) => string;
  classes?: ClassOverrides;
};

function cn(...xs: Array<string | false | null | undefined>) {
  return xs.filter(Boolean).join(" ");
}

function defaultFormat(n: number, currency = "₹", unit = "L", decimals = 1) {
  const formatted = new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(n);
  return `${currency} ${formatted}${unit}`;
}

export default function KpiRangeCard({
  title,
  actual,
  ideal,
  minIdeal,
  tab,
  maxIdeal,
  currency = "₹",
  unit = "L",
  decimals = 1,
  actualLabel = "Actual Value",
  idealLabel = "Ideal",
  format,
  classes,
}: KpiRangeCardProps) {
  const renderValue = (n: number) =>
    format ? format(n) : defaultFormat(n, currency, unit, decimals);

  const bg = classes?.bg ?? "bg-green-50";
  const titleCls =
    classes?.title ??
    "text-neutral-gray-950 text-sm font-medium font-fira leading-tight";
  const labelCls =
    classes?.label ??
    "text-neutral-gray-500 text-xs md:text-sm font-normal font-fira leading-none md:leading-tight";
  const actualCls =
    classes?.actualValue ??
    "text-success-600 text-2xl md:text-3xl font-normal font-spirits leading-tight md:leading-tight";
  const idealCls =
    classes?.idealValue ??
    "text-neutral-gray-600 text-base md:text-lg font-medium font-fira leading-normal md:leading-7";

  return (
    <div
      className={cn(
        "w-full p-3 md:p-4 rounded-lg shadow-[0px_1px_4px_0px_rgba(12,12,13,0.10)] inline-flex flex-col justify-start items-start gap-4",
        bg,
        classes?.root
      )}
    >
      {/* Title Section */}
      <div className="self-stretch inline-flex justify-between items-start">
        <div className={cn("flex-1 justify-start", titleCls)}>{title}</div>
      </div>

      {/* Content Section */}
      <div className="self-stretch flex flex-col justify-center items-start gap-4">
        {/* Actual Value */}
        <div className="self-stretch flex flex-col justify-center items-start gap-1">
          <div className={cn("justify-start", labelCls)}>{actualLabel}</div>
          <div className={cn("justify-center", actualCls)}>
            {renderValue(actual)}
          </div>
        </div>

        {/* Ideal Range */}
        <div className="self-stretch flex flex-col justify-center items-start ">
          <div
            className={cn(
              "justify-start text-neutral-gray-500 text-sm font-normal font-fira leading-tight"
            )}
          >
            {idealLabel}
          </div>
          <div className={cn("self-stretch justify-center", idealCls)}>
            {tab === "emergency"
              ? renderValue(ideal)
              : `${renderValue(minIdeal)} - ${renderValue(maxIdeal)}`}
          </div>
        </div>
      </div>
    </div>
  );
}
