"use client";
import { useUserStore } from "@/stores/userStore";
import { WithQuery } from "@/utils/withQuery";
import SurrenderCard from "./surrender";
import CommissionCard from "../investments/components/CommissionCard";
import { useDashboardData } from "@/hooks/useDashboardData";
import SummaryTable from "./components/SummaryTable";
import PolicyDetails from "./components/PolicyEvaluation";
import { AssistanceDesk } from "../(home)/components/AssistanceDesk";
import Breadcrumbs from "@/components/breadcrumbs/Breadcrumbs";

export default function Investments() {
  const userCode = useUserStore((s) => s.userCode);
  const customerCode = useUserStore((s) => s.customerCode);

  const queries = useDashboardData({
    userCode: userCode || "",
    customerCode: customerCode || "",
  });

  return (
    <WithQuery query={queries.workbookPage5}>
      {(p5) => (
        <WithQuery query={queries.summaryRecommendation}>
          {(summaryData) => (
            <WithQuery query={queries.commissionLoss}>
              {(commissionData) => (
                <>
                  <Breadcrumbs
                    labelMap={{ insurance: "Insurance" }}
                    className="block md:hidden mb-5"
                    showHome={false}
                  />
                  <SurrenderCard data={p5} NOP={summaryData.total_policy} />

                  <PolicyDetails
                    policyEvaluations={p5.insurancePolicyEvaluations}
                    totals={p5.insurance_total}
                  />
                  <div className="mt-5">
                    {Number(
                      commissionData?.loss_commision_projection
                        ?.commission_lost_till_date ?? 0
                    ) > 0 && (
                      <CommissionCard
                        commissionTillDate={Number(
                          commissionData?.loss_commision_projection
                            ?.commission_lost_till_date ?? 0
                        )}
                        commissionProjection={{
                          five_years: Number(
                            commissionData?.loss_commision_projection
                              ?.commission_projection_5_years ?? 0
                          ),
                          ten_years: Number(
                            commissionData?.loss_commision_projection
                              ?.commission_projection_10_years ?? 0
                          ),
                          twenty_years: Number(
                            commissionData?.loss_commision_projection
                              ?.commission_projection_20_years ?? 0
                          ),
                        }}
                        type="3years"
                      />
                    )}
                  </div>

                  <div className="flex flex-col mt-4 bg-gray-100">
                    <h1 className="justify-start text-neutral-gray-950 text-lg font-medium font-fira leading-7">
                      Recommendation Summary
                    </h1>
                    <div className="mt-5 ">
                      <SummaryTable />
                    </div>
                    <div className="mt-5"></div>
                  </div>
                  <div className="mb-8">
                    <WithQuery query={queries.allDetails}>
                      {(details) => (
                        <AssistanceDesk
                          isHorizontal={false}
                          title="Need assistance?"
                          subtitle={
                            "We will guide you through each step and handhold you through the documentation and process, ensuring a smooth experience.  Please note, final claim settlement is always at the discretion of the insurance company"
                          }
                          customer={details.customer}
                        />
                      )}
                    </WithQuery>
                  </div>
                </>
              )}
            </WithQuery>
          )}
        </WithQuery>
      )}
    </WithQuery>
  );
}
