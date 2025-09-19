import { useDashboardData } from "@/hooks/useDashboardData";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useUserStore } from "@/stores/userStore";
import { WithQuery } from "@/utils/withQuery";
import DesktopViewTotalAssetPorfolio from "./DesktopViewTotalAssetPorfolio";
import MobileViewTotalAssetPortfolio from "./MobileViewTotalAssetPortfolio";

function TotalAssetPortfolio() {
    const { userCode, customerCode } = useUserStore();
    const queries = useDashboardData({ userCode, customerCode });
    const isDesktop = useMediaQuery('(min-width: 768px)');

    const portfolioColors = {
        "Equity": { bg: "#CBDBEC", legend: "#9EBDDB" },
        "Debt": { bg: "#FDDD8A", legend: "#FCCB4D" },
        "Real Estate": { bg: "#BAD5C7", legend: "#90B8A4" },
        "Alternative Investments": { bg: "#E2E1F3", legend: "#8A7CC9" },
        "Commodities": { bg: "#FECACA", legend: "#FB923C" },
        "Default": { bg: "#e5e7eb", legend: "#F87171" },
    };

    return (
        <div className='rounded-lg bg-white p-5 shadow-md sm:p-6 font-fira'>
            <WithQuery
                query={queries.workbookPage2}
                errorFallback={() => <div>Error fetching portfolio data</div>}>
                {(data) => {
                    const rawPieData = data?.workbook_Assets?.pie || [];
                    const passiveIncomeAsset = rawPieData.find(
                        (asset) => asset.particular === "Passive Income Assets"
                    );
                    const passiveIncomeValue = passiveIncomeAsset ? Number(passiveIncomeAsset.percentage) : 0;
                    let pieData = rawPieData;

                    if (passiveIncomeValue > 0) {
                        const debtAsset = pieData.find(d => d.particular === 'Debt');
                        if (debtAsset) {
                            pieData = rawPieData.map((asset) => {
                                if (asset.particular === "Debt") {
                                    return { ...asset, percentage: String(Number(asset.percentage) + passiveIncomeValue) };
                                }
                                return asset;
                            }).filter((asset) => asset.particular !== "Passive Income Assets");
                        } else {
                            pieData = rawPieData.map(asset =>
                                asset.particular === "Passive Income Assets" ? { ...asset, particular: "Debt" } : asset
                            );
                        }
                    }

                    const assets = pieData.filter((asset) => Number(asset.percentage) > 0);
                    const totalValue = data?.workbook_Assets?.assets_total?.reduce(
                        (total, item) => total + Number(item.value), 0
                    ) || 0;

                    const viewProps = {
                        pieData: assets,
                        portfolioColors,
                        totalValue,
                        assets,
                    };

                    return isDesktop ? (
                        <DesktopViewTotalAssetPorfolio {...viewProps} />
                    ) : (
                        <MobileViewTotalAssetPortfolio {...viewProps} />
                    );
                }}
            </WithQuery>
        </div>
    );
}

export default TotalAssetPortfolio;
