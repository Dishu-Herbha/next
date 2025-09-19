import { Skeleton } from "@/components/ui/skeleton";

/**
 * Renders a skeleton loading state for the ClassificationTable component.
 * It adapts to show different layouts for mobile and desktop views.
 * @param {object} props - The component props.
 * @param {boolean} props.isMobile - If true, renders the mobile skeleton layout.
 */
function ClassificationTableSkeleton({ isMobile }) {

    /**
     * Skeleton layout for desktop view.
     * Shows a grid of summary cards and a single large table below.
     */
    const DesktopSkeleton = () => (
        <div className="mx-auto mt-5 flex flex-col gap-5">
            {/* Skeletons for the summary cards grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {Array.from({ length: 5 }).map((_, index) => (
                    <Skeleton key={index} className="h-16 w-full rounded-lg" />
                ))}
            </div>
            {/* Skeleton for the table section */}
            <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3">
                    <Skeleton className="w-4 h-4 rounded-sm" />
                    <Skeleton className="h-6 w-48" />
                </div>
                <Skeleton className="h-72 w-full rounded-lg" />
            </div>
        </div>
    );

    /**
     * Skeleton layout for mobile view.
     * Shows a vertical list of summary cards, with the first one appearing
     * expanded with a table underneath it.
     */
    const MobileSkeleton = () => (
        <div className="max-w-7xl mx-auto mt-5">
            <div className="grid grid-cols-1 gap-5">
                {/* First item is shown as "selected" with a table */}
                <div>
                    <Skeleton className="h-16 w-full rounded-lg" />
                    <Skeleton className="h-64 w-full rounded-lg mt-2" />
                </div>
                {/* Subsequent items are collapsed */}
                <div>
                    <Skeleton className="h-28 w-full rounded-lg" />
                </div>
                <div>
                    <Skeleton className="h-28 w-full rounded-lg" />
                </div>
            </div>
        </div>
    );

    return (
        <div className="mt-5 p-5 shadow-md rounded-lg bg-white font-fira">
            {/* Skeleton for the main title and subtitle */}
            <Skeleton className="h-7 w-1/4" />
            <Skeleton className="h-5 w-2/5 mt-2" />

            {/* Conditionally render the appropriate skeleton based on screen size */}
            {isMobile ? <MobileSkeleton /> : <DesktopSkeleton />}
        </div>
    );
}

export default ClassificationTableSkeleton;
