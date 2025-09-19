// A React component that displays a summary card for "Impact in Premium".
// This component is styled using Tailwind CSS and is designed to be responsive.

import { formatIndianNumber } from '@/utils/utils';
import { clsx } from 'clsx';
import React from 'react';

interface ImpactInPremiumProps {
    amount: number;
    positiveImpact: boolean;
}

const ImpactInPremium: React.FC<ImpactInPremiumProps> = ({
    amount,
    positiveImpact
}) => {
    return (
        // Main container for the component.
        <div className={clsx(
            "self-stretch w-full p-6 rounded-lg shadow-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4",
            {
                'bg-success-50': positiveImpact,
                'bg-red-50': !positiveImpact,
            }
        )}>

            {/* Left section containing the title and subtitle */}
            {/* On all screen sizes, this block aligns its content to the start (left). */}
            <div className="flex flex-col justify-center items-start gap-1 text-left">
                {/* Main title */}
                <div className="text-neutral-gray-950 text-lg font-medium font-fira leading-7">
                    Impact in Premium
                </div>
                {/* Subtitle with additional information */}
                <div className="text-neutral-gray-600 text-sm font-normal font-fira leading-tight mt-1">
                    (Traditional Policies to be surrendered / stopped) - (Additional Term Insurance recommended)
                </div>
            </div>

            {/* Right section containing the premium amount and approximation text */}
            <div className="flex justify-start sm:justify-end items-center gap-2 flex-shrink-0">
                <div className={clsx("text-3xl font-normal font-spirits leading-tight",
                    {
                        'text-success-600': positiveImpact,
                        'text-red-600': !positiveImpact,
                    }
                )}>
                    ₹ {formatIndianNumber(amount)}
                </div>
                <div className="text-neutral-600 text-sm font-normal font-fira leading-tight">
                    (approx)
                </div>
            </div>
        </div>
    );
}

export default ImpactInPremium;

