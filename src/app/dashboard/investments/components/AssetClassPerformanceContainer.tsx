// --- Container Component ---
'use client';

import { useDashboardData } from "@/hooks/useDashboardData";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useUserStore } from "@/stores/userStore";
import { formatCurrency } from "@/utils/utils";
import { WithQuery } from "@/utils/withQuery";
import { useEffect, useMemo, useState } from "react";
import ClassificationTable from "./ClassificationTable";
import ClassificationTableSkeleton from "./ClassificationTableSkeleton";

const displayAssetClasses = {
    equity: { title: 'Equity', color: '#9EBDDB', bgColor: '#E8EEF6', lineColor: '#4E85B8', textColor: '#356494', borderColor: '#9EBDDB', headerColor: '#F4F7FB' },
    debt: { title: 'Debt', color: '#FCCB4D', bgColor: '#FFF9EB', lineColor: '#FCCB4D', textColor: '#B48409', borderColor: '#FCCB4D', headerColor: '#FFF9EB' },
    'real-estate': { title: 'Real Estate', color: '#90B8A4', bgColor: '#F5F8F6', lineColor: '#699882', textColor: '#3E6353', borderColor: '#90B8A4', headerColor: '#F5F8F6' },
    alternative: { title: 'Alternative', color: '#8A7CC9', bgColor: '#F6F6FC', lineColor: '#8A7CC9', textColor: '#6D57AA', borderColor: '#CBC8EA', headerColor: '#F6F6FC' },
    commodities: { title: 'Commodities', color: '#EF4444', bgColor: '#FEF2F2', lineColor: '#EF4444', textColor: '#DC2626', borderColor: '#FCA5A5', headerColor: '#FEF2F2' },
};
const apiToDisplayMapping = { 'Equity': 'equity', 'Debt': 'debt', 'Real Estate': 'real-estate', 'Alternative Investment': 'alternative' };

interface GroupedAssetData {
    title: string;
    color: string;
    bgColor: string;
    lineColor: string;
    textColor: string;
    borderColor: string;
    headerColor: string;
    totalValue: number;
    data: any[];
}

const hybridFundAllocation = {
    'Arbitrage Fund': { equity: 0, debt: 100 },
    'Balanced Advantage': { equity: 50, debt: 50 },
    'Balance Hybrid Funds': { equity: 50, debt: 50 },
    'Capital Protection Funds': { equity: 20, debt: 80 },
    'Conservative Hybrid Funds': { equity: 30, debt: 70 },
    'Dynamic Asset Allocation': { equity: 50, debt: 50 },
    'Equity Savings': { equity: 30, debt: 70 },
    'Multi Asset Allocation': { equity: 70, debt: 30 },
    'Aggressive Hybrid': { equity: 80, debt: 20 },
};

const npsCategoryMapping = {
    'Equity': 'equity',
    'Corporate Debt': 'debt',
    'Government Sector': 'debt',
    'Alternative Investment Funds': 'alternative'
};



function AssetClassPerformanceContainer() {
    const { userCode, customerCode } = useUserStore();
    const queries = useDashboardData({ userCode, customerCode });
    const isMobile = useMediaQuery('(max-width: 767px)');

    const [selectedKey, setSelectedKey] = useState(null);
    const [isExpanded, setIsExpanded] = useState(false);

    const { summaryItems, tableItems, itemKeys } = useMemo(() => {
        const table = queries.workbookPage2.data?.workbook_Assets?.table;
        if (!table) return { summaryItems: {}, tableItems: {}, itemKeys: [] };

        const groupedData: { [key: string]: GroupedAssetData } = {};
        for (const [key, config] of Object.entries(displayAssetClasses)) {
            groupedData[key] = { ...config, totalValue: 0, data: [] };
        }

        // Helper function to create a table row object, reducing duplication
        const createTableRow = (key, assetName, value, yieldPercentage, rawPercentage, percentageString) => ({
            rawPercentage,
            cells: [
                <span key={`${key}-asset`} className="self-stretch justify-start text-neutral-gray-950 text-sm font-medium  font-fira leading-tight">{assetName}</span>,
                <span key={`${key}-val`} className="self-stretch justify-start text-neutral-gray-950 text-sm font-medium  font-fira leading-tight">{formatCurrency(value)}</span>,
                <span key={`${key}-yield`} className="justify-start text-green-500 text-sm font-medium font-fira leading-tight">{`${yieldPercentage}%`}</span>,
                <span key={`${key}-alloc`} className="justify-start text-neutral-gray-800 text-sm font-normal font-fira leading-tight"> {percentageString}</span>,
            ]
        });

        let totalValue = 0;
        for (const item of table) {
            const value = parseFloat(item.market_value);
            totalValue += value;
            const assetName = item.asset.trim();
            const rawPercentage = parseFloat(item.percentage);

            if (item.nps_details && item.nps_details.length > 0) {
                for (const detail of item.nps_details) {
                    const subValue = value * (detail.nps_percent_value / 100);
                    const displayKey = npsCategoryMapping[detail.category_name];
                    if (displayKey && groupedData[displayKey]) {
                        groupedData[displayKey].totalValue += subValue;
                        const npsRawPercentage = rawPercentage * (detail.nps_percent_value / 100);
                        const row = createTableRow(
                            `${assetName}-${detail.category_name}`,
                            `${assetName} (${detail.category_name})`,
                            subValue,
                            item.yield_percentage,
                            npsRawPercentage,
                            `${npsRawPercentage.toFixed(2)}%`
                        );
                        groupedData[displayKey].data.push(row);
                    }
                }
            } else if (item.asset_class === 'Equity + Debt' || item.asset_class === 'Hybrid') {
                const allocation = hybridFundAllocation[assetName] || { equity: 50, debt: 50 };
                const equityValue = value * (allocation.equity / 100);
                const debtValue = value * (allocation.debt / 100);

                if (groupedData.equity && allocation.equity > 0) {
                    groupedData.equity.totalValue += equityValue;
                    const equityRawPercentage = rawPercentage * (allocation.equity / 100);
                    const row = createTableRow(
                        `${assetName}-equity`,
                        `${assetName} (Equity)`,
                        equityValue,
                        item.yield_percentage,
                        equityRawPercentage,
                        `${equityRawPercentage.toFixed(2)}%`
                    );
                    groupedData.equity.data.push(row);
                }

                if (groupedData.debt && allocation.debt > 0) {
                    groupedData.debt.totalValue += debtValue;
                    const debtRawPercentage = rawPercentage * (allocation.debt / 100);
                    const row = createTableRow(
                        `${assetName}-debt`,
                        `${assetName} (Debt)`,
                        debtValue,
                        item.yield_percentage,
                        debtRawPercentage,
                        `${debtRawPercentage.toFixed(2)}%`
                    );
                    groupedData.debt.data.push(row);
                }
            } else {
                let displayKey;
                if (assetName.toLowerCase().includes('gold') || assetName.toLowerCase().includes('silver')) {
                    displayKey = 'commodities';
                } else {
                    displayKey = apiToDisplayMapping[item.asset_class];
                }

                if (displayKey && groupedData[displayKey]) {
                    groupedData[displayKey].totalValue += value;
                    const row = createTableRow(
                        assetName,
                        assetName,
                        value,
                        item.yield_percentage,
                        rawPercentage,
                        `${item.percentage}%`
                    );
                    groupedData[displayKey].data.push(row);
                }
            }
        }

        const finalSummary = {};
        const finalTableData = {};
        for (const key in groupedData) {
            if (groupedData[key].totalValue > 0) {
                const categoryData = groupedData[key];
                finalSummary[key] = {
                    ...categoryData,
                    value: formatCurrency(categoryData.totalValue),
                    percentage: totalValue > 0 ? `${((categoryData.totalValue / totalValue) * 100).toFixed(2)}%` : '0.00%',
                };
                finalTableData[key] = categoryData.data.sort((a, b) => b.rawPercentage - a.rawPercentage);
            }
        }

        return { summaryItems: finalSummary, tableItems: finalTableData, itemKeys: Object.keys(finalSummary) };
    }, [queries.workbookPage2.data]);

    useEffect(() => {
        if (selectedKey === null && itemKeys.length > 0) {
            setSelectedKey(itemKeys[0]);
        } else if (selectedKey && !itemKeys.includes(selectedKey)) {
            setSelectedKey(itemKeys[0] || null);
        }
    }, [itemKeys, selectedKey]);

    useEffect(() => {
        setIsExpanded(false);
    }, [selectedKey]);

    const tableColumns = [
        { title: 'Type', key: 'type' },
        { title: 'Market Value', key: 'marketValue' },
        { title: 'Yield (%)', key: 'yield' },
        { title: 'Allocation', key: 'allocation' },
    ];

    return (
        <WithQuery query={queries.workbookPage2}
            loadingFallback={<ClassificationTableSkeleton isMobile={isMobile} />}>
            {() => (
                <ClassificationTable
                    title="Asset Class Performance"
                    subTitle="Complete breakdown of all holdings with performance metrics"
                    showTableTitle={true}
                    summaryItems={summaryItems}
                    tableItems={tableItems}
                    tableColumns={tableColumns}
                    isMobile={isMobile}
                    selectedKey={selectedKey}
                    onSelectKey={setSelectedKey}
                    isExpanded={isExpanded}
                    onToggleExpand={() => setIsExpanded(!isExpanded)}
                />
            )}
        </WithQuery>
    );
}

export default AssetClassPerformanceContainer;