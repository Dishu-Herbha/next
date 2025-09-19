"use client";

import { CommonUtils } from "@/utils/commonUtils";
import { InfoCard } from "./DynamicInfoCard";
type InfoCardProps = {
  surplus: number;
  creditScore: string;
};
export default function DashboardInfoCards({
  surplus,
  creditScore,
}: InfoCardProps) {
  const combinedShadow =
    "shadow-[0px_1px_4px_0px_rgba(12,12,13,0.05),0px_1px_4px_0px_rgba(12,12,13,0.10)]";

  return (
    <div className="self-stretch inline-flex justify-center items-start gap-5 w-full">
      {/* Surplus Card */}
      <InfoCard
        iconPath="/icons/monthly-surplus.svg"
        title="Surplus"
        value={`${CommonUtils.formatCurrency(surplus) ?? "-"}`}
        tagLabel="As on 20th March 2025"
        className={`p-3 md:p-6 bg-white rounded-lg ${combinedShadow}`}
      />

      {/* Credit Score Card */}
      <InfoCard
        iconPath="/icons/credit-score.svg"
        title="Credit Score"
        value={creditScore || "-"}
        tagLabel="As on 20th March 2025"
        className={`p-3 md:p-6 bg-white rounded-lg ${combinedShadow}`}
      />
    </div>
  );
}
