import React from 'react';

// 1. Interface and Component for a single Legend Item
// ======================================================

export interface LegendItemProps {
    range: string;
    label: string;
    colorClass: string;
}

const LegendItem: React.FC<LegendItemProps> = ({ range, label, colorClass }) => {
    return (
        <div className="flex-1 rounded bg-neutral-gray-100 px-2 py-2 text-center sm:flex-none">
            <div className="flex flex-col sm:flex-row sm:items-center">
                <span className="font-fira text-xs font-normal leading-tight text-neutral-gray-500 sm:text-sm">
                    {range}
                </span>
                <span className="hidden px-1 font-fira text-xs font-normal leading-tight text-neutral-gray-500 sm:inline sm:text-sm">
                    -
                </span>
                <span className={`font-fira text-xs font-medium leading-tight sm:text-sm ${colorClass}`}>
                    {label}
                </span>
            </div>
        </div>
    );
};

export default LegendItem;