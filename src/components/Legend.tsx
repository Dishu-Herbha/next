"use client";

import clsx from "clsx";

export default function Legend({ items, isRow = true }: LegendProps) {
  return (
    <div
      className={clsx(
        "flex justify-start",
        isRow
          ? "flex-row items-center gap-5 "
          : "flex-col items-start gap-4 w-full"
      )}
    >
      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-2 w-full lg:w-auto">
          {/* Marker */}
          {item.type === "box" ? (
            <span
              className="block w-4 h-4 rounded-sm"
              style={{ backgroundColor: item.color }}
            />
          ) : (
            <div className="w-4 h-4 relative flex items-center">
              <span
                className="w-10 h-[2px]"
                style={{ backgroundColor: item.color }}
              />
              <span
                className="absolute left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: item.pointColor || item.color }}
              />
            </div>
          )}

          {/* Label + Percentage together */}
          <div className="flex items-center justify-between lg:justify-start lg:gap-1 w-full lg:w-auto">
            <span
              className={clsx(
                "justify-start text-neutral-gray-950 text-xs font-medium font-fira leading-none"
              )}
            >
              {item.label}
            </span>
            {item.percentage && (
              <span
                className={clsx(
                  "font-fira lg:text-base text-neutral-gray-950  text-base font-medium leading-normal"
                )}
              >
                {item.percentage}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

interface LegendProps {
  items: LegendItem[];
  isRow?: boolean;
}

interface LegendItem {
  label: string;
  type: "box" | "line";
  color: string;
  pointColor?: string;
  percentage?: string;
}
