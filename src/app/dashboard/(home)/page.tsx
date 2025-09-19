"use client";

import { WithQuery } from "@/utils/withQuery";
import { useEffect } from "react";

import { useHomeData } from "@/hooks/useHomeData";
import { useUserStore } from "@/stores/userStore";
import { calculatePhase } from "@/utils/phaseUtil";
import FbsScoreBar from "./components/FbsScoreBar";
import FinancialAnalysisPanel from "./components/FinancialAnalysisPanel";
import DashboardInfoCards from "./components/infocard/InfoCardData";
import InsuranceCard from "./components/InsuranceCard";
import LoanCard from "./components/LoanCard";
import NetworthCard from "./components/NetworthCard";
import Investment from "./components/Investments";
import TaxInfoCardData from "./components/infocard/TaxInfoCardData";
import { MoneySignMobileComponent } from "./components/MoneySignMobileComponent";

export default function DashboardPage() {
  const userCode = useUserStore((s) => s.userCode);
  const customerCode = useUserStore((s) => s.customerCode);
  const setUserProfile = useUserStore((s) => s.setUserProfile);

  // Call hooks before any early returns
  const queries = useHomeData({
    userCode: userCode || "",
    customerCode: customerCode || "",
  });

  // Update user profile in store when workbook data is available
  useEffect(() => {
    if (
      queries.workbookPage1.data?.full_name &&
      queries.workbookPage1.data?.money_sign
    ) {
      const calculatedPhase = calculatePhase(
        queries.workbookPage1.data.building_phase.age_group
      );

      setUserProfile(
        queries.workbookPage1.data.full_name,
        queries.workbookPage1.data.money_sign,
        queries.workbookPage1.data?.gen_profile,
        calculatedPhase
      );
    }
  }, [queries.workbookPage1.data, setUserProfile]);

  // Early skeleton while waiting for store hydration
  if (!userCode || !customerCode) {
    return (
      <div className="flex h-64 items-center justify-center">
        <p>Loading user session...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5 mb-8">
      {/* Error Testing - only in development */}

      {/* ---- page1 boundary once (Money sign + FBS) ---- */}
      <WithQuery query={queries.workbookPage1}>
        {(p1) => (
          <>
            {/* ---- page2 boundary once (Networth, Insurance, Loans) ---- */}
            <WithQuery query={queries.workbookPage2}>
              {(p2) => (
                <>
                  {/* Mobile Layout - Option A: Most Important First */}

                  <div className="flex flex-col gap-5 lg:hidden">
                    <WithQuery query={queries.workbookPage1}>
                      {(p1) => (
                        <div className="">
                          <MoneySignMobileComponent
                            moneySign={p1?.money_sign}
                            userName={p1?.full_name}
                          />
                        </div>
                      )}
                    </WithQuery>
                    <WithQuery query={queries.allDetails}>
                      {(details) => (
                        <NetworthCard
                          totalAssets={Number(
                            p2?.workbook_Assets?.market_value_total ?? 0
                          )}
                          totalLiabilities={Number(
                            p2?.workbook_Liabilities
                              ?.outstanding_balance_total ?? 0
                          )}
                          lastSynced="20th March 2025"
                          customer={details.customer}
                        />
                      )}
                    </WithQuery>
                    <WithQuery query={queries.workbookPage6}>
                      {(p6) => (
                        <WithQuery query={queries.creditScore}>
                          {(creditScore) => (
                            <DashboardInfoCards
                              creditScore={creditScore.credit_score}
                              surplus={
                                p6.data.next_Three_Months_Action_Plan
                                  .one_month_surplus
                              }
                            />
                          )}
                        </WithQuery>
                      )}
                    </WithQuery>
                    <FbsScoreBar score={Number(p1?.fbs ?? 0)} />
                    <TaxInfoCardData />
                    <Investment assets={p2.workbook_Assets.pie} />

                    <WithQuery query={queries.financialAnalysis}>
                      {(financialData) => (
                        <FinancialAnalysisPanel data={financialData.data} />
                      )}
                    </WithQuery>

                    <InsuranceCard
                      title="Insurance"
                      lastSynced="Last updated 20th March 2025"
                      data={p2?.workbook_Insurance?.insurance_table ?? []}
                    />

                    <LoanCard
                      title="Liabilities"
                      lastSynced="Last updated 20th March 2025"
                      data={p2?.workbook_Liabilities?.table ?? []}
                    />
                    {/* <WithQuery query={queries.allDetails}>
                      {(details) => (
                        <AssistanceDesk customer={details.customer} />
                      )}
                    </WithQuery> */}
                  </div>

                  {/* Desktop Layout - 2x2 Grid */}
                  <div className="hidden lg:flex flex-col gap-5">
                    {/* Top Row: Networth + Right Column (Info Cards + FBS + Insurance) */}
                    <div className="flex flex-row gap-5">
                      {/* Net Worth - Left Side */}
                      <div className="w-1/2 ">
                        <WithQuery query={queries.allDetails}>
                          {(details) => (
                            <NetworthCard
                              totalAssets={Number(
                                p2?.workbook_Assets?.market_value_total ?? 0
                              )}
                              totalLiabilities={Number(
                                p2?.workbook_Liabilities
                                  ?.outstanding_balance_total ?? 0
                              )}
                              lastSynced="20th March 2025"
                              customer={details.customer}
                            />
                          )}
                        </WithQuery>
                      </div>

                      {/* Right Column: Info cards, FBS, Insurance */}
                      <div className="w-1/2 flex flex-col gap-5">
                        <WithQuery query={queries.workbookPage6}>
                          {(p6) => (
                            <WithQuery query={queries.creditScore}>
                              {(creditScore) => (
                                <DashboardInfoCards
                                  creditScore={creditScore.credit_score}
                                  surplus={
                                    p6.data.next_Three_Months_Action_Plan
                                      .one_month_surplus
                                  }
                                />
                              )}
                            </WithQuery>
                          )}
                        </WithQuery>

                        <FbsScoreBar score={Number(p1?.fbs ?? 0)} />
                        <TaxInfoCardData />
                      </div>
                    </div>
                    <Investment assets={p2.workbook_Assets.pie} />

                    {/* Second Row: Financial Analysis + Column (Loans + Assistance) */}
                    <div className="flex flex-row gap-5 h-auto">
                      {/* Financial Analysis Panel - Left Side (50%) */}
                      <div className="w-1/2 flex">
                        <WithQuery query={queries.financialAnalysis}>
                          {(financialData) => (
                            <FinancialAnalysisPanel data={financialData.data} />
                          )}
                        </WithQuery>
                      </div>

                      {/* Right Column - Loans + Assistance Desk (50%) */}
                      <div className="w-1/2 flex flex-col gap-5">
                        <LoanCard
                          title="Liabilities"
                          lastSynced="AS on 20th March 2025"
                          data={p2?.workbook_Liabilities?.table ?? []}
                        />
                        <InsuranceCard
                          title="Insurance"
                          lastSynced="As on 20th March 2025"
                          data={p2?.workbook_Insurance?.insurance_table ?? []}
                        />
                      </div>
                    </div>
                  </div>
                </>
              )}
            </WithQuery>
          </>
        )}
      </WithQuery>
    </div>
  );
}
