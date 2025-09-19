
function AssetColorBox({ color }) {
    return (
        <span
            className="h-4 w-4 rounded-[2px] mr-2 flex-shrink-0"
            style={{ backgroundColor: color }}
        />
    );
}

export default AssetColorBox;