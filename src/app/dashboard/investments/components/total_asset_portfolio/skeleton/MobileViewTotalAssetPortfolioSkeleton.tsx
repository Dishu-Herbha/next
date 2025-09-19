// components/skeleton/mobile-skeleton-total-asset-portfolio.tsx

const MobileTotalAssetPortfolioSkeleton = () => {
    return (
        <div className='flex w-full animate-pulse flex-col items-center gap-8 font-fira'>
            {/* Top Section: Details Skeleton */}
            <div className='flex w-full flex-col items-center gap-3 text-center'>
                <div className='flex items-center gap-2'>
                    <div className='h-10 w-10 rounded-full bg-gray-200'></div>
                    <div className='h-6 w-48 rounded bg-gray-200'></div>
                </div>
                <div className='mt-1 h-10 w-40 rounded bg-gray-200'></div>
                <div className='h-5 w-52 rounded bg-gray-200'></div>
                <div className='mt-2 flex flex-wrap justify-center gap-3'>
                    <div className='h-7 w-20 rounded bg-gray-200'></div>
                    <div className='h-7 w-16 rounded bg-gray-200'></div>
                    <div className='h-7 w-24 rounded bg-gray-200'></div>
                </div>
            </div>

            {/* Bottom Section: Chart and Legend Skeleton */}
            <div className='flex w-full flex-col items-center gap-8'>
                <div className='relative h-48 w-48 rounded-full bg-gray-200'></div>
                <div className='w-full max-w-xs space-y-3 text-sm'>
                    {/* Skeleton for 5 legend items */}
                    {[...Array(5)].map((_, i) => (
                        <div key={i} className='flex items-center justify-between'>
                            <div className='flex items-center gap-2'>
                                <div className='h-4 w-4 rounded-sm bg-gray-200'></div>
                                <div className='h-4 w-28 rounded bg-gray-200'></div>
                            </div>
                            <div className='h-4 w-8 rounded bg-gray-200'></div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MobileTotalAssetPortfolioSkeleton;
