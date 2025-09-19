"use client";

import Image from "next/image";
import React from "react";
import clsx from "clsx";

interface InfoCardProps {
  iconPath: string;
  title: string;
  value: string | number;
  tagLabel?: string;
  className?: string;
}

export const InfoCard: React.FC<InfoCardProps> = ({
  iconPath,
  title,
  value = "-",
  tagLabel,
  className,
}) => {
  return (
    <div
      style={{
        boxShadow:
          "0px 1px 4px 0px rgba(12,12,13,0.05), 0px 1px 4px 0px rgba(12,12,13,0.10)",
      }}
      className={clsx(
        "self-stretch p-3 md:p-6 md:pb-10 bg-white rounded-lg inline-flex flex-col justify-start items-start gap-2 w-full",
        className
      )}
    >
      {/* Top Section */}
      <div className="flex flex-col justify-start items-start gap-2 w-full">
        <div className="inline-flex justify-center items-center gap-2">
          <div className="w-8 h-8 relative overflow-hidden">
            <Image src={iconPath} alt={title} fill className="object-contain" />
          </div>
          <div className="inline-flex flex-col justify-center items-start">
            <span className="text-black md:text-neutral-gray-950 text-sm md:text-lg font-medium font-fira leading-tight md:leading-7">
              {title}
            </span>
            {/* Show tagLabel only on desktop here */}
            <span className="hidden md:block text-neutral-gray-400 text-xs font-normal font-fira leading-none">
              {tagLabel ?? ""}
            </span>
          </div>
        </div>

        {/* Value */}
        <div className="flex flex-col justify-center items-start gap-4 md:gap-2">
          <span className="text-neutral-gray-800 md:text-neutral-gray-950 text-3xl md:text-4xl font-normal font-spirits leading-9 md:leading-10">
            {value}
          </span>
          {/* Show tagLabel only on mobile here */}
          <span className="block md:hidden text-neutral-gray-400 text-xs font-normal font-fira leading-none">
            {tagLabel ?? ""}
          </span>
        </div>
      </div>
    </div>
  );
};
