"use client";

import { useUserStore } from "@/stores/userStore";
import { useDashboardData } from "@/hooks/useDashboardData";
import TopHeaderCard from "@/components/TopHeaderCard";
import { WithQuery } from "@/utils/withQuery";
import { CommonUtils } from "@/utils/commonUtils";
import { TaxInfoCard } from "./TaxInfoCard";

export default function TaxInfoCardData() {
  const userCode = useUserStore((s) => s.userCode);
  const customerCode = useUserStore((s) => s.customerCode);
  const queries = useDashboardData({ userCode, customerCode });

  return (
    <WithQuery query={queries.fwp}>
      {(fwp) => (
        <>
          <div className="flex flex-col bg-white rounded-lg shadow-[0px_1px_4px_0px_rgba(12,12,13,0.05),0px_1px_4px_0px_rgba(12,12,13,0.10)] p-6 gap-3">
            <TopHeaderCard
              title="Tax"
              lastSynced=""
              image="tax-saving.svg"
              link="dashboard/tax"
            />
            <div className="self-stretch flex flex-col sm:flex-row justify-start items-stretch gap-5">
              {/* Total Income */}
              <TaxInfoCard
                className="flex-1"
                title="Total Income"
                subtitle="As on 20th March 2025"
                value={CommonUtils.formatCurrency(
                  fwp.incomeDetails.salaryIncome +
                    fwp.incomeDetails.businessIncome +
                    fwp.incomeDetails.additionalIncome
                )}
              />

              {/* Potential Tax Savings */}
              <TaxInfoCard
                className="flex-1"
                title="Potential Tax Savings"
                subtitle="As on 20th March 2025"
                value={CommonUtils.formatCurrency(fwp.potentialTaxSavings)}
                tagLabel={fwp.financialYear.replace("Financial Year", "")}
              />
            </div>
          </div>
        </>
      )}
    </WithQuery>
  );
}
