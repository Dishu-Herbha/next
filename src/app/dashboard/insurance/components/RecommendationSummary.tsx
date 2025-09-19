import SummaryTable from "./SummaryTable";




function RecommendationSummary() {
    return (
        <div >
            <h1 className="justify-start text-neutral-gray-950 text-lg font-medium font-fira leading-7 mb-3">Recommendation Summary</h1>
            <div className="flex flex-col gap-5">
                <SummaryTable />
            </div>
        </div>
    );
}


export default RecommendationSummary;