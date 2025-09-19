"use client";

import Image from "next/image";
import clsx from "clsx";

interface InfoCardProps {
  iconPath: string;
  title: string;
  value: string | number;
  tagLabel?: string; // e.g. "Financial Year 2024 - 2025"
  className?: string;
}

export function TaxInfoCard({
  iconPath,
  title,
  value = "-",
  tagLabel,
  className,
}: InfoCardProps) {
  return (
    <div
      className={clsx(
        // ✅ Responsive card styles
        "self-stretch p-5 bg-white rounded-lg shadow-[0px_1px_4px_0px_rgba(12,12,13,0.05),0px_1px_4px_0px_rgba(12,12,13,0.10)] inline-flex flex-col justify-start items-start gap-3",
        "h-auto sm:h-44", // mobile height
        className
      )}
    >
      {/* Top Section */}
      <div className="flex flex-col justify-start items-start gap-2 w-full">
        {/* Icon + Title */}
        <div className="inline-flex justify-start items-center gap-2">
          <div className="w-10 h-10 relative overflow-hidden">
            {/* ✅ Desktop: use Image | Mobile: custom TAX logo */}
            <Image
              src={iconPath}
              alt={title}
              width={40}
              height={40}
              className="object-contain sm:block"
            />
          </div>

          <span className="text-neutral-gray-950 text-lg font-medium font-fira leading-7">
            {title}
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
