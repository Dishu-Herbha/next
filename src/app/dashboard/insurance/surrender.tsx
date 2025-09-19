"use client";

import SurrenderTopSection from "./components/TotalSurrenderValue";
import SurrenderBottomSection from "./components/ViewSurrenderValues";
import { WithQuery } from "@/utils/withQuery";
import { useUserStore } from "@/stores/userStore";
import { useDashboardData } from "@/hooks/useDashboardData";
import LabelValueCard from "./components/LabelValueCard";
import { WorkbookPage5 } from "@/models/workbook/model/page5";
import { CommonUtils } from "@/utils/commonUtils";

interface SurrenderCardProps {
  data: WorkbookPage5;
  NOP: number;
}

export default function SurrenderCard({ NOP }: SurrenderCardProps) {
  const userCode = useUserStore((s) => s.userCode);
  const customerCode = useUserStore((s) => s.customerCode);

  const queries = useDashboardData({
    userCode: userCode || "",
    customerCode: customerCode || "",
  });

  return (
    <WithQuery query={queries.surrenderImpact}>
      {(surrenderImpact) => {
        if (!surrenderImpact || surrenderImpact.data?.length === 0) {
          // ✅ No surrenderImpact → Show only NOP (without container styles)
          return (
            <div className="flex justify-start">
              <div className="w-full md:w-1/2">
                <LabelValueCard
                  label="Number of Policies (NOP)"
                  value={NOP}
                  single={true}
                />
              </div>
            </div>
          );
        }

        // ✅ Calculate totals
        const totalSurrenderValue = surrenderImpact.data.reduce(
          (sum: number, item: any) =>
            sum + Number(item.surrender_val_received || 0),
          0
        );
        const totalAnnualValue = surrenderImpact.data.reduce(
          (sum: number, item: any) => sum + Number(item.premium_saved || 0),
          0
        );
        const totalCommissionValue = surrenderImpact.data.reduce(
          (sum: number, item: any) => sum + Number(item.commission_saved || 0),
          0
        );

        // ✅ Only wrap in container when we have surrenderImpact
        return (
          <div className="bg-white rounded-xl shadow-md md:p-6 p-5 flex flex-col gap-6">
            <div className="flex flex-col gap-6">
              <SurrenderTopSection
                value={CommonUtils.formatIndianCurrency(totalSurrenderValue)}
                NOP={surrenderImpact.data.length}
                annualPremium={totalAnnualValue}
                netSavings={totalCommissionValue}
              />

              <SurrenderBottomSection surrenderImpact={surrenderImpact} />
            </div>
          </div>
        );
      }}
    </WithQuery>
  );
}
