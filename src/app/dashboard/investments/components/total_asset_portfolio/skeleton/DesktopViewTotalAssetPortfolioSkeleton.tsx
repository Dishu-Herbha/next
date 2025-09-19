import { Skeleton } from "@/components/ui/skeleton";

function DesktopTotalAssetPortfolioSkeleton() {
    return <div className="flex items-center justify-between">
        <div>
            <Skeleton className="h-10 w-10 rounded-full" />
            <Skeleton className="h-8 w-48 mt-3" />
            <Skeleton className="h-6 w-64 mt-2" />
            <div className="flex gap-2 mt-4">
                <Skeleton className="h-7 w-20 rounded-md" />
                <Skeleton className="h-7 w-20 rounded-md" />
                <Skeleton className="h-7 w-24 rounded-md" />
            </div>
        </div>
        <div className="flex items-center gap-8">
            <Skeleton className="w-40 h-40 rounded-full" />
            <div className="space-y-3">
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-4 w-40" />
            </div>
        </div>
    </div>;
}

export default DesktopTotalAssetPortfolioSkeleton;