"use client";

import Image from "next/image";
import clsx from "clsx";

interface InfoCardProps {
  title: string;
  subtitle: string;
  value: string | number;
  tagLabel?: string; // e.g. "Financial Year 2024 - 2025"
  className?: string;
}

export function TaxInfoCard({
  title,
  subtitle,
  value = "-",
  tagLabel,
  className,
}: InfoCardProps) {
  return (
    <div
      className={clsx(
        // ✅ Responsive card styles
        "self-stretch p-5 rounded-lg outline outline-1 outline-neutral-gray-200 inline-flex flex-col justify-start items-start gap-3",
        "h-auto sm:h-44", // mobile height
        className
      )}
    >
      {/* Top Section */}
      <div className="flex flex-col justify-start items-start gap-2 w-full">
        {/* Title + Subtitle */}
        <div className="inline-flex flex-col justify-start">
          <span className="text-neutral-gray-950 text-lg font-medium font-fira leading-7">
            {title}
          </span>
          <span className="text-neutral-gray-400 text-xs font-normal font-fira leading-none">
            {subtitle}
          </span>
        </div>

        {/* Value + Tag */}
        <div className="flex flex-col justify-center items-start gap-3">
          <span className="text-neutral-gray-800 text-4xl font-normal font-spirits leading-10">
            {value}
          </span>

          {tagLabel && (
            <div className="px-2 py-1 bg-blue-brand-50 inline-flex justify-center items-center rounded">
              <span className="text-blue-brand-700 text-sm font-medium font-fira leading-tight">
                {tagLabel}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
