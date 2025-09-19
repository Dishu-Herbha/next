
import ClassificationTableSkeleton from "../../ClassificationTableSkeleton";
import DesktopTotalAssetPortfolioSkeleton from "./DesktopViewTotalAssetPortfolioSkeleton";
import MobileTotalAssetPortfolioSkeleton from "./MobileViewTotalAssetPortfolioSkeleton";
interface InvestmentPageSkeletonProps {
    isDesktop: boolean;
}

function InvestmentPageSkeleton({ isDesktop }: InvestmentPageSkeletonProps) {
    return isDesktop ? (
        <div className="flex flex-col gap-2" >
            <div className="rounded-lg bg-white p-5 shadow-md sm:p-6 font-fira">
                <DesktopTotalAssetPortfolioSkeleton />
            </div>
            <ClassificationTableSkeleton isMobile={!isDesktop} />
            <ClassificationTableSkeleton isMobile={!isDesktop} />
        </div>
    ) : (
        <div>
            <div className="rounded-lg bg-white p-5 shadow-md sm:p-6 font-fira">
                <MobileTotalAssetPortfolioSkeleton />
            </div>
            <ClassificationTableSkeleton isMobile={!isDesktop} />
            <ClassificationTableSkeleton isMobile={!isDesktop} />
        </div>
    );
}

export default InvestmentPageSkeleton;
