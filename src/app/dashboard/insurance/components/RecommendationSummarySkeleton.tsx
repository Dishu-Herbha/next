import { Skeleton } from '@/utils/Skeleton';
import React from 'react';

//--- Skeleton for a single Table ---

const TableSkeleton = () => {
    const renderSkeletonRows = (count: number) => {
        return Array.from({ length: count }).map((_, index) => (
            <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                <td className="px-6 py-4"><Skeleton className="h-4 w-full" /></td>
                <td className="px-6 py-4"><Skeleton className="h-4 w-full" /></td>
                <td className="px-6 py-4"><Skeleton className="h-4 w-full" /></td>
            </tr>
        ));
    };

    return (
        <div className="shadow-md bg-gray-100 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
                <table className="min-w-full">
                    <thead>
                        <tr className="bg-gray-100">
                            <th style={{ width: '50%' }} className="px-6 py-4"><Skeleton className="h-5 w-3/4" /></th>
                            <th style={{ width: '25%' }} className="px-6 py-4"><Skeleton className="h-5 w-3/4" /></th>
                            <th style={{ width: '25%' }} className="px-6 py-4"><Skeleton className="h-5 w-3/4" /></th>
                        </tr>
                    </thead>
                    <tbody>
                        {renderSkeletonRows(3)}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

// --- Skeleton for the Impact in Premium card ---

const ImpactInPremiumSkeleton: React.FC = () => {
    return (
        <div className="self-stretch w-full p-6 bg-gray-50 rounded-lg shadow-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex flex-col justify-center items-start gap-2 w-full">
                <Skeleton className="h-6 w-48" />
                <Skeleton className="h-4 w-full max-w-sm mt-1" />
            </div>
            <div className="flex justify-start sm:justify-end items-center gap-2 flex-shrink-0">
                <Skeleton className="h-8 w-32" />
                <Skeleton className="h-4 w-16" />
            </div>
        </div>
    );
}

// --- Main Skeleton for SummaryTable (Desktop/Responsive) ---

const SummaryTableSkeleton = () => {
    return (
        <div>
            <div className="grid sm:grid-cols-2 grid-cols-1 gap-5 mb-5">
                <TableSkeleton />
                <TableSkeleton />
            </div>
            <ImpactInPremiumSkeleton />
        </div>
    );
}

// --- Skeleton for Mobile View ---

/**
 * A skeleton loader specifically for the mobile layout of the summary table.
 * It stacks all elements vertically.
 */
export const SummaryTableMobileSkeleton = () => {
    return (
        <div className="flex flex-col gap-5">
            <TableSkeleton />
            <TableSkeleton />
            <ImpactInPremiumSkeleton />
        </div>
    );
};


/**
 * A skeleton loader for the entire RecommendationSummary component.
 * It provides a placeholder for the main title and embeds the
 * skeleton for the summary tables and impact card.
 */
const RecommendationSummarySkeleton = () => {
    return (
        <div >
            {/* Container for the main content skeleton */}
            <div className="flex flex-col gap-5">
                {/* Responsive Skeletons: one for desktop, one for mobile */}
                <div className="hidden sm:block">
                    <SummaryTableSkeleton />
                </div>
                <div className="block sm:hidden">
                    <SummaryTableMobileSkeleton />
                </div>
            </div>
        </div>
    );
}

export default RecommendationSummarySkeleton;
