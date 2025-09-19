"use client";
import Image from "next/image";
import AssetPortfolio from "./investments_cards/AssetsPortfolio";
import InvestmentInfoCard from "./investments_cards/InvestmentCard";
import { WithQuery } from "@/utils/withQuery";
import { useDashboardData } from "@/hooks/useDashboardData";
import { useUserStore } from "@/stores/userStore";
import { CommonUtils } from "@/utils/commonUtils";
import TopHeaderCard from "@/components/TopHeaderCard";

interface ApiPieItem {
  particular: string;
  percentage: string;
}

interface AssetPortfolioProps {
  assets: ApiPieItem[];
}
export default function Investment({ assets }: AssetPortfolioProps) {
  const customerCode = useUserStore((s) => s.customerCode);
  const userCode = useUserStore((s) => s.userCode);
  const queries = useDashboardData({
    userCode: userCode || "",
    customerCode: customerCode || "",
  });
  return (
    <WithQuery query={queries.workbookPage5}>
      {(p5) => (
        <>
          <div className="p-6 bg-white shadow-[0px_1px_4px_0px_rgba(12,12,13,0.05),0px_1px_4px_0px_rgba(12,12,13,0.10)] rounded-lg flex flex-col gap-3">
            {/* Header */}
            <TopHeaderCard
              title="Investments"
              lastSynced=""
              image="investment-icon.svg"
              link="dashboard/investments"
            />

            {/* src="/icons/investment-icon.svg" */}

            {/* Cards Row */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
              {/* Asset Portfolio */}
              <AssetPortfolio assets={assets} />

              {/* No. of Mutual Funds */}
              <InvestmentInfoCard
                title="No. of Mutual Funds"
                subtitle="As on 20th March 2025"
                value={
                  <span className="text-orange-500 text-4xl font-normal">
                    {p5?.mf_count.mf_count || "-"}
                  </span>
                }
                footer={
                  p5?.mf_count.comment ||
                  "It is best to keep the count to 6 or less"
                }
              />

              {/* Mutual Fund Portfolio Value */}
              <InvestmentInfoCard
                title="Mutual Fund Portfolio Value"
                subtitle="As on 20th March 2025"
                value={
                  <span className="text-4xl font-normal">
                    {CommonUtils.formatCurrency(
                      Number(p5?.total.current_value || 0)
                    )}
                  </span>
                }
              />

              {/* Avg Portfolio Score */}
              <InvestmentInfoCard
                title="Avg Portfolio Score"
                highlight
                value={
                  <div className="flex items-center gap-5">
                    <span className="text-success-600 text-4xl font-normal font-spirits leading-10">
                      {p5?.total.fund_evaluation_score || "-"}
                    </span>
                    <span className="px-2.5 py-1 text-xs rounded bg-success-100 text-success-700 font-medium leading-none font-fira">
                      HIGH
                    </span>
                  </div>
                }
                footer={
                  <span className="text-success-600 text-xs font-normal font-fira leading-none">
                    Based on the 1 Finance proprietary research
                  </span>
                }
              />
            </div>
          </div>
        </>
      )}
    </WithQuery>
  );
}
