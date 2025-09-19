"use client";

import { WithQuery } from "@/utils/withQuery";
import IncomeOverView from "./components/IncomeOverview";
import OurRecommendation from "./components/OurRecommendation";
import { TaxComparison } from "./components/TaxComparision";
import TaxInfoCardData from "./components/TaxInfoCardData";
import { useUserStore } from "@/stores/userStore";
import { useTaxData } from "@/hooks/useTaxData";
import TaxPlanning from "./components/TaxPlanning";
import { AssistanceDesk } from "../(home)/components/AssistanceDesk";
import Breadcrumbs from "@/components/breadcrumbs/Breadcrumbs";

export default function TaxPage() {
  const userCode = useUserStore((s) => s.userCode);
  const customerCode = useUserStore((s) => s.customerCode);
  const queries = useTaxData({
    userCode: userCode || "",
    customerCode: customerCode || "",
  });

  return (
    <WithQuery query={queries.fwp}>
      {(fwp) => (
        <>
          <div className="flex flex-col gap-5 pb-8">
            <Breadcrumbs
              labelMap={{ tax: "Tax" }}
              className="block md:hidden"
              showHome={false}
            />
            <div className="self-stretch flex flex-col xl:flex-row gap-5 items-stretch">
              {/* LEFT SIDE */}
              <div className="flex-1 flex flex-col gap-5">
                {/* Tax Info cards */}
                <TaxInfoCardData
                  saving={fwp.potentialTaxSavings}
                  income={
                    fwp.incomeDetails.salaryIncome +
                    fwp.incomeDetails.additionalIncome +
                    fwp.incomeDetails.businessIncome
                  }
                  tag={fwp.financialYear.replace("Financial Year", "")}
                />

                {/* Income Overview */}
                <div className="flex-1 flex">
                  <IncomeOverView
                    income={fwp.incomeDetails.salaryIncome}
                    business={fwp.incomeDetails.businessIncome}
                    additional={fwp.incomeDetails.additionalIncome}
                  />
                </div>
              </div>

              {/* RIGHT SIDE: Tax Comparison */}
              <div className="flex-1 flex">
                <TaxComparison
                  title="Tax Comparison"
                  idealOldRegimeForYou={fwp.oldRegimeTax.idealTaxRegime}
                  rows={[
                    {
                      label: "Income",
                      oldRegime:
                        fwp.incomeDetails.salaryIncome +
                        fwp.incomeDetails.additionalIncome +
                        fwp.incomeDetails.businessIncome,
                      newRegime:
                        fwp.incomeDetails.salaryIncome +
                        fwp.incomeDetails.additionalIncome +
                        fwp.incomeDetails.businessIncome,
                    },
                    {
                      label: "Non-Taxable Component",
                      oldRegime: fwp.oldRegimeTax.nonTaxableIncome,
                      newRegime: fwp.newRegimeTax.nonTaxableIncome,
                    },
                    {
                      label: "Standard Deduction",
                      oldRegime: fwp.oldRegimeTax.standardDeduction,
                      newRegime: fwp.newRegimeTax.standardDeduction,
                    },
                    {
                      label: "Deductions",
                      oldRegime: fwp.oldRegimeTax.deductionClaimed,
                      newRegime: fwp.newRegimeTax.deductionClaimed,
                    },
                    {
                      label: "Taxable Income",
                      oldRegime: fwp.oldRegimeTax.taxableIncome,
                      newRegime: fwp.newRegimeTax.taxableIncome,
                      bgColor: "bg-success-50",
                    },
                    {
                      label: "Tax Liability",
                      oldRegime: fwp.oldRegimeTax.totalTaxPayable,
                      newRegime: fwp.newRegimeTax.totalTaxPayable,
                      bgColor: "bg-success-50",
                    },
                  ]}
                />
              </div>
            </div>

            {/* <TaxPlanning /> */}
            <TaxPlanning
              year={fwp.financialYear}
              totalAllowed={fwp.deductionTable.allowedTotalDeductions}
              totalPotential={fwp.deductionTable.potentialTotalDeductions}
              rows={fwp.deductionTable.deductionsData}
            />

            {/* Recommendation */}
            <OurRecommendation
              saving={{
                saving: fwp.potentialTaxSavings,
                additonalSaving: fwp.potentialAdditionalInvestment,
              }}
              oldRegime={{
                income: fwp.recommendedOldRegimeTax.taxableIncome,
                tax: fwp.recommendedOldRegimeTax.totalTaxPayable,
                taxRate: fwp.recommendedOldRegimeTax.effectiveTaxRate,
                isRecommended: fwp.recommendedOldRegimeTax.isRecommended,
              }}
              newRegime={{
                income: fwp.recommendedNewRegimeTax.taxableIncome,
                tax: fwp.recommendedNewRegimeTax.totalTaxPayable,
                taxRate: fwp.recommendedNewRegimeTax.effectiveTaxRate,
                isRecommended: fwp.recommendedNewRegimeTax.isRecommended,
              }}
            />

            <WithQuery query={queries.allDetails}>
              {(details) => (
                <AssistanceDesk
                  title="To plan and save taxes efficiently"
                  customer={details.customer}
                  isHorizontal={false}
                  subtitle={undefined}
                />
              )}
            </WithQuery>
          </div>
        </>
      )}
    </WithQuery>
  );
}
