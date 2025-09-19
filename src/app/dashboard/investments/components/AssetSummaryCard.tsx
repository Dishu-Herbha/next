


const AssetSummaryCard = ({
    assetKey,
    asset,
    isSelected,
    onClick,
    lineColor = '#4A90E2',
    textColor = '#black',
    bgColor = 'white',
    borderColor = '#4A90E2',
}) => {
    // Guard against cases where asset data might not be available.
    if (!asset) {
        return null;
    }

    return (
        <div
            id={assetKey}
            onClick={() => onClick(assetKey)}
            className="p-3 bg-white rounded-lg border cursor-pointer transition-all duration-300 shadow-md"
            style={{
                borderColor: isSelected ? borderColor : '#E5E7EB',
                backgroundColor: isSelected ? bgColor : 'white',
            }}>
            <div className="flex justify-between items-center space-x-3">
                <div className='flex flex-row space-x-2' >
                    <div className="w-2 rounded-[2px]" style={{ backgroundColor: lineColor }}></div>
                    <div>
                        <p className="text-neutral-gray-950 text-sm font-normal font-fira leading-tight">{asset.title}</p>
                        <p className="text-neutral-gray-950 text-base font-medium font-fira leading-normal">{asset.value}</p>
                    </div>
                </div>
                <div className="text-xl font-normal font-spirits leading-loose" style={{ color: textColor }}>{asset.percentage}</div>
            </div>
        </div>
    );
};

export default AssetSummaryCard;