"use client";

import { WithQuery } from "@/utils/withQuery";
import { useUserStore } from "@/stores/userStore";
import { useLiabilitiesData } from "@/hooks/useLiabilitiesData";
import LiabilitiesOverview from "./components/LiabilitiesOverview";
import LiabilitiesTable from "./components/LiabilitiesTable";
import { AssistanceDesk } from "../(home)/components/AssistanceDesk";
import Breadcrumbs from "@/components/breadcrumbs/Breadcrumbs";

export default function LiabilitiesPage() {
  const userCode = useUserStore((s) => s.userCode);
  const customerCode = useUserStore((s) => s.customerCode);

  const queries = useLiabilitiesData({
    userCode: userCode || "",
    customerCode: customerCode || "",
  });

  if (!userCode || !customerCode) {
    return (
      <div className="flex h-64 items-center justify-center">
        <p>Loading user session...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5 mb-8">
      <Breadcrumbs
        labelMap={{ liabilities: "Liabilities" }}
        className="block md:hidden"
        showHome={false}
      />
      <WithQuery query={queries.workbookPage2}>
        {(p2) => (
          <WithQuery query={queries.workbookPage3}>
            {(p3) => (
              <>
                {/* Overview Section with Doughnut Chart (from page2) and Summary Table (from page3) */}
                <LiabilitiesOverview
                  liabilityData={p2?.workbook_Liabilities?.table ?? []}
                  managementData={p3?.liability_Management ?? null}
                />

                {/* Detailed Liabilities Table (from page2) */}
                <LiabilitiesTable
                  data={p2?.workbook_Liabilities?.table ?? []}
                />

                {/* Advisor Section */}
                <WithQuery query={queries.allDetails}>
                  {(details) => (
                    <AssistanceDesk
                      customer={details.customer}
                      title="To restructure your liabilities and improve cash flow"
                      isHorizontal={false}
                      subtitle={undefined}
                    />
                  )}
                </WithQuery>
              </>
            )}
          </WithQuery>
        )}
      </WithQuery>
    </div>
  );
}
