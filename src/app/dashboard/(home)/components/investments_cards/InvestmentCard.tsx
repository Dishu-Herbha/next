"use client";
import React from "react";
import clsx from "clsx";

interface InvestmentCardProps {
  title: string;
  subtitle?: string;
  value?: React.ReactNode;
  footer?: React.ReactNode;
  highlight?: boolean;
  className?: string;
}

export default function InvestmentInfoCard({
  title,
  subtitle,
  value,
  footer,
  highlight = false,
  className,
}: InvestmentCardProps) {
  return (
    <div
      className={clsx(
        "p-4 rounded-lg border shadow-sm flex flex-col justify-between",
        highlight
          ? "bg-success-50 border-green-200"
          : "bg-white border-gray-200",
        className
      )}
    >
      <div>
        {/* Title */}
        <h3 className="text-black text-base font-medium font-fira leading-normal">
          {title}
        </h3>

        {/* Subtitle */}
        <p className="h-4 text-xs text-neutral-gray-400 font-normal font-fira leading-none">
          {subtitle || ""}
        </p>

        {/* Value */}
        {value && (
          <div className="mt-3 text-4xl font-normal text-gray-900 font-spirits leading-10">
            {value}
          </div>
        )}

        {/* Footer */}
        {footer && (
          <div className="mt-3 text-xs text-neutral-gray-500 font-normal font-fira leading-none">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
