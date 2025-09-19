"use client";

import { CommonUtils } from "@/utils/commonUtils";
import { TaxInfoCard } from "./infocard/TaxInfoCard";

interface TaxCardProps {
  saving: number;
  income: number;
  tag: string;
}

export default function TaxInfoCardData({ saving, income, tag }: TaxCardProps) {
  return (
    <div className="self-stretch h-full flex flex-col sm:flex-row justify-start items-stretch gap-5">
      {/* Potential Tax Savings */}
      <TaxInfoCard
        className="flex-1"
        iconPath="/icons/tax-saving.svg"
        title="Potential Tax Savings"
        value={CommonUtils.formatCurrency(saving)}
        tagLabel={tag}
      />

      {/* Total Income */}
      <TaxInfoCard
        className="flex-1"
        iconPath="/icons/tax-income.svg"
        title="Total Income"
        value={CommonUtils.formatCurrency(income)}
      />
    </div>
  );
}
