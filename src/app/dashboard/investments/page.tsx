"use client";
import AssetClassPerformanceContainer from "@/app/dashboard/investments/components/AssetClassPerformanceContainer";
import { useUserStore } from "@/stores/userStore";
// import MutualFundCategoryBreakDown from "@/app/dashboard/investments/components/MutualFundCategoryBreakDown";
import Breadcrumbs from "@/components/breadcrumbs/Breadcrumbs";
import { useDashboardData } from "@/hooks/useDashboardData";
import { WithQuery } from "@/utils/withQuery";
import { AssistanceDesk } from "../(home)/components/AssistanceDesk";
import CommissionCard from "./components/CommissionCard";
import FundCategoryCard from "./components/FundCategory";
import MutualFundCategoryBreakDown from "./components/MutualFundCategoryBreakDown";
import MutualFundPortfolio from "./components/MutualFundTable/PortfolioTable";
import PortfolioOverlap from "./components/portfolioOverlalp";
import TotalAssetPortfolio from "./components/total_asset_portfolio/TotalAssetPortfolio";

export default function Investments() {
  const userCode = useUserStore((s) => s.userCode);
  const customerCode = useUserStore((s) => s.customerCode);

  const queries = useDashboardData({
    userCode: userCode || "",
    customerCode: customerCode || "",
  });

  return (
    <WithQuery query={queries.workbookPage5}>
      {(data) => {
        const portfolioAllocation = Array.isArray(data.mf_allocation)
          ? data.mf_allocation
          : [];
        const equityCapData = Array.isArray(data.equity_cap)
          ? data.equity_cap
          : [];

        const table = queries.workbookPage5.data.table;

        return (
          <div className="flex flex-col gap-5">
            <Breadcrumbs
              labelMap={{ investments: "Investments" }}
              className="block md:hidden mb-5"
              showHome={false}
            />
            <TotalAssetPortfolio />
            <AssetClassPerformanceContainer />
            <FundCategoryCard
              portfolioAllocation={portfolioAllocation}
              equityCapData={equityCapData}
            />
            <MutualFundCategoryBreakDown table={table} />
            <CommissionCard
              commissionTillDate={data?.mf_commission_till_date ?? 0}
              commissionProjection={data?.mf_commission_projection}
            />
            <MutualFundPortfolio data={data.table} totals={data.total} />
            <PortfolioOverlap data={data?.mf_overlap} />
            <div className="mb-8">
              <WithQuery query={queries.allDetails}>
                {(details) => (
                  <AssistanceDesk
                    isHorizontal={false}
                    title="To Rebalance your Portfolio"
                    customer={details.customer}
                    subtitle={undefined}
                  />
                )}
              </WithQuery>
            </div>
          </div>
        );
      }}
    </WithQuery>
  );
}
