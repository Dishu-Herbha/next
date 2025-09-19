import AssetColorBox from "./AssetColorBox";



// Define the type for the props, which was used but not defined in the original snippet.
type PieLegend = {
    color: string;
    label: string;
    percentage: number | string;
};

function PieLegend({ color, label, percentage }: PieLegend) {
    return (

        <div className="flex w-full items-center justify-between">
            <div className="flex items-center">
                <AssetColorBox color={color} />
                <span className="justify-start text-neutral-gray-950 text-sm font-normal font-fira leading-tight" >{label}:</span>
            </div>
            <span className="text-neutral-gray-950 text-sm font-medium font-fira leading-tight">{percentage}%</span>
        </div>
    );
}

export default PieLegend;