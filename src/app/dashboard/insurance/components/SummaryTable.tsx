import ConfigTable from "@/components/ConfigTable";
import { ColumnConfig, TableRow } from "@/components/Table";
import { useDashboardData } from "@/hooks/useDashboardData";
import { useUserStore } from "@/stores/userStore";
import { formatCurrency } from "@/utils/utils";
import { WithQuery } from "@/utils/withQuery";
import { useMemo } from "react";
import ImpactInPremium from "./ImpactInPremium";
import RecommendationSummarySkeleton from "./RecommendationSummarySkeleton";


// --- Main Component to Display the Recommendation Summary ---
const SummaryTable = () => {
    // Mock API response based on your provided data and image
    const userCode = useUserStore((s) => s.userCode);
    const customerCode = useUserStore((s) => s.customerCode);

    // Call hooks before any early returns
    const queries = useDashboardData({
        userCode: userCode || "",
        customerCode: customerCode || "",
    });
    // --- Configuration for Traditional Life Insurance Table ---
    const traditionalColumns: ColumnConfig[] = [
        { title: 'Traditional Life Insurance', width: '50%' },
        { title: 'Sum Assured', width: '25%', align: 'left' },
        { title: 'Premium', width: '25%', align: 'left' },
    ];
    const termInsuranceColumns: ColumnConfig[] = [
        { title: 'Term Insurance', width: '50%' },
        { title: 'Sum Assured', width: '25%', align: 'left' },
        { title: 'Premium', width: '25%', align: 'left' },
    ];

    return (
        <div>
            <WithQuery query={queries.summaryRecommendation} loadingFallback={<RecommendationSummarySkeleton />}>
                {(data) => {
                    const imapactInPremium = data.stop_premium - data.additional_recommended_premium;
                    const positiveImpact = imapactInPremium >= 0;
                    const traditionalRows = useMemo<TableRow[]>(() => [
                        {
                            cells: [
                                <span className="justify-start text-neutral-gray-950 text-sm font-normal font-fira leading-tight" > {`Total Policies (${data.total_policy ?? 0})`}</span>,
                                <span className="self-stretch justify-start text-neutral-gray-950 text-sm font-normal font-fira leading-tight">{formatCurrency(data.total_sum_assured)}  </span>,
                                <span className="self-stretch justify-start text-neutral-gray-950 text-sm font-normal font-fira leading-tight">{formatCurrency(data.total_premium)}  </span>,
                            ]
                        },
                        {
                            cells: [
                                <span className="self-stretch justify-start text-neutral-gray-950 text-sm font-normal font-fira leading-tight">{`Policies to be continued (${data.continue_policy ?? 0})`}  </span>,
                                <span className="self-stretch justify-start text-neutral-gray-950 text-sm font-normal font-fira leading-tight">{formatCurrency(data.continue_sum_assured)}  </span>,
                                <span className="self-stretch justify-start text-neutral-gray-950 text-sm font-normal font-fira leading-tight">{formatCurrency(data.continue_premium)}  </span>
                            ]
                        },
                        {
                            cells: [
                                <span className="self-stretch justify-start text-neutral-gray-950 text-sm font-medium font-fira leading-tight">{`Policies to be surrendered / stopped (${data.stop_total ?? 0})`}  </span>,
                                <span className="self-stretch justify-start text-neutral-gray-950 text-sm font-medium font-fira leading-tight">{formatCurrency(data.stop_sum_assured)}  </span>,
                                <span className="self-stretch justify-start text-neutral-gray-950 text-sm font-medium font-fira leading-tight">{formatCurrency(data.stop_premium)}  </span>
                            ]
                        },
                    ], [data]);

                    const termInsuranceRows = useMemo<TableRow[]>(() => [
                        {
                            cells: [
                                <span className="self-stretch justify-start text-neutral-gray-950 text-sm font-normal font-fira leading-tight">{'Ideal Cover recommended'}  </span>,
                                <span className="self-stretch justify-start text-neutral-gray-950 text-sm font-normal font-fira leading-tight">{formatCurrency(data.recommendended_cover)}  </span>,
                                <span className="self-stretch justify-start text-neutral-gray-950 text-sm font-normal font-fira leading-tight">{formatCurrency(data.additional_recommended_premium)}  </span>,
                            ]
                        },
                        {
                            cells: [
                                <span className="self-stretch justify-start text-neutral-gray-950 text-sm font-normal font-fira leading-tight">{'Existing Cover'}  </span>,
                                <span className="self-stretch justify-start text-neutral-gray-950 text-sm font-normal font-fira leading-tight">{formatCurrency(data.existing_cover)}  </span>,
                                <span className="self-stretch justify-start text-neutral-gray-950 text-sm font-normal font-fira leading-tight">{formatCurrency(data.continue_premium)}  </span>,
                            ]
                        },
                        {
                            cells: [
                                <span className="self-stretch justify-start text-neutral-gray-950 text-sm font-medium font-fira leading-tight">{'Additional Cover recommended  '}  </span>,
                                <span className="self-stretch justify-start text-neutral-gray-950 text-sm font-medium font-fira leading-tight">{formatCurrency(data.additional_cover)}  </span>,
                                <span className="self-stretch justify-start text-neutral-gray-950 text-sm font-medium font-fira leading-tight">{formatCurrency(data.additional_recommended_premium)}  </span>,
                            ]
                        },
                    ], [data]);

                    return (
                        <div>
                            <div className="grid sm:grid-cols-2 grid-cols-1 gap-5 mb-5">
                                <div className="shadow-sm rounded-lg overflow-hidden">
                                    <div className="overflow-x-auto mobile-scrollbar">
                                        <div className="">
                                            <ConfigTable
                                                columns={traditionalColumns}
                                                rows={traditionalRows}
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="shadow-sm rounded-lg overflow-hidden">
                                    <div className="overflow-x-auto mobile-scrollbar">
                                        <div className="">
                                            <ConfigTable
                                                columns={termInsuranceColumns}
                                                rows={termInsuranceRows}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <ImpactInPremium amount={Math.abs(imapactInPremium)} positiveImpact={positiveImpact} />
                        </div>
                    );
                }}
            </WithQuery>
        </div>
    );
}

export default SummaryTable;
