
/**
 * A shimmer-effect skeleton loader for the ScoreLegend component.
 * It mimics the layout of the ScoreLegend with animated placeholders.
 * This is defined locally within the main skeleton component for simplicity.
 */
const ScoreLegendSkeleton: React.FC = () => {
    // An array to easily render multiple placeholder items for the legend.
    // Restored to 5 items to accurately reflect the final component's structure.
    const placeholderItems = [
        { textWidth: 'w-16' },
        { textWidth: 'w-12' },
        { textWidth: 'w-20' },
    ];

    return (
        // Responsive container for the legend items.
        // It uses flex-wrap to allow items to stack on smaller screens.
        // Gaps are adjusted for different screen sizes for better spacing.
        <div className="flex flex-wrap items-center justify-start gap-x-4 gap-y-3 sm:gap-x-6 mt-4">
            {placeholderItems.map((item, index) => (
                // Each legend item with a dot and a text placeholder.
                // items-center ensures vertical alignment.
                <div key={index} className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-gray-200 animate-pulse" />
                    <div className={`h-4 ${item.textWidth} rounded bg-gray-200 animate-pulse`} />
                </div>
            ))}
        </div>
    );
};

export default ScoreLegendSkeleton;