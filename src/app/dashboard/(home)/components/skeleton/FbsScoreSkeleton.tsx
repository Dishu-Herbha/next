'use client';
import React from 'react';
import ScoreLegendSkeleton from '../skeleton/ScoreLegendSkeleton';



/**
 * A self-contained, shimmer-effect skeleton loader for the FbsScoreBar component.
 * It displays an animated placeholder that mimics the entire layout of the score bar,
 * including the header and legend, providing a cohesive loading experience.
 */
const FbsScoreBarSkeleton: React.FC = () => {
    return (
        <div className="w-full max-w-xl mx-auto bg-white rounded-xl shadow-md p-6 font-sans box-border">
            {/* Header Placeholder */}
            <div className="flex items-baseline gap-2">
                {/* Placeholder for "FBS" title */}
                <div className="h-7 w-16 bg-gray-300 rounded-md animate-pulse"></div>
                {/* Placeholder for "(Financial Behaviour Score)" subtitle */}
                <div className="h-5 w-48 bg-gray-200 rounded-md animate-pulse"></div>
            </div>

            {/* Render the legend's skeleton */}
            <ScoreLegendSkeleton />

            {/* Score Bar Placeholder Area */}
            <div className="flex items-start gap-3 sm:gap-2 mt-24 mb-2">
                {/* Placeholder for "0" label */}
                <div className="h-7 w-6 bg-gray-300 rounded-md animate-pulse sm:w-8"></div>

                {/* Main bar structure placeholder */}
                <div className="relative w-full h-4 sm:h-8">
                    {/* The bar itself is a simple, pulsing rounded rectangle. 
                        It doesn't need to be segmented in the skeleton state. */}
                    <div className="h-full w-full bg-gray-200 rounded-full animate-pulse"></div>
                </div>

                {/* Placeholder for "100" label */}
                <div className="h-7 w-8 bg-gray-300 rounded-md animate-pulse sm:w-12"></div>
            </div>
        </div>
    );
};

export default FbsScoreBarSkeleton;
