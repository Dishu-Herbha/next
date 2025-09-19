// --- Container Component ---
"use client";

import { useMediaQuery } from "@/hooks/useMediaQuery";
import { formatCurrency } from "@/utils/utils";
import { useEffect, useMemo, useState } from "react";
import ClassificationTable from "./ClassificationTable";

const displayAssetClasses = {
    equity: {
        title: "Equity",
        color: "#8A7CC9",
        bgColor: "#F6F6FC",
        lineColor: "#8A7CC9",
        textColor: "#6D57AA",
        borderColor: "#CBC8EA",
        headerColor: "#F6F6FC",
    },
    debt: {
        title: "Debt",
        color: "#9EBDDB",
        bgColor: "#E8EEF6",
        lineColor: "#4E85B8",
        textColor: "#356494",
        borderColor: "#9EBDDB",
        headerColor: "#F4F7FB",
    },
    hybrid: {
        title: "Hybrid",
        color: "#F59E0B",
        bgColor: "#FFF5ED",
        lineColor: "#EA700C",
        textColor: "#EA700C",
        borderColor: "#FDB274",
        headerColor: "#FFF5ED",
    },
    other: {
        title: "Other",
        color: "#90B8A4",
        bgColor: "#F5F8F6",
        lineColor: "#699882",
        textColor: "#3E6353",
        borderColor: "#90B8A4",
        headerColor: "#F5F8F6",
    },
};
const apiToDisplayMapping = {
    Equity: "equity",
    Debt: "debt",
    Hybrid: "hybrid",
};

function MutualFundCategoryBreakdown({ table }) {

    const [selectedKey, setSelectedKey] = useState(null);
    const [isExpanded, setIsExpanded] = useState(false);
    const isMobile = useMediaQuery("(max-width: 767px)");

    const { summaryItems, tableItems, itemKeys } = useMemo(() => {
        if (!table) return { summaryItems: {}, tableItems: {}, itemKeys: [] };

        const groupedData = {};
        for (const [key, config] of Object.entries(displayAssetClasses)) {
            groupedData[key] = { ...config, totalValue: 0, data: [] };
        }

        let totalPortfolioValue = 0;
        for (const item of table) {
            const value = parseFloat(item.current_value);
            totalPortfolioValue += value;
            const displayKey = apiToDisplayMapping[item.category] || "other";

            if (groupedData[displayKey]) {
                groupedData[displayKey].totalValue += value;
                groupedData[displayKey].data.push(item);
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
                    percentage:
                        totalPortfolioValue > 0
                            ? `${(
                                (categoryData.totalValue / totalPortfolioValue) *
                                100
                            ).toFixed(2)}%`
                            : "0.00%",
                };
                const schemeTypeGroup = categoryData.data.reduce((acc, item) => {
                    const value = parseFloat(item.current_value);
                    acc[item.scheme_type] = (acc[item.scheme_type] || 0) + value;
                    return acc;
                }, {} as { [key: string]: number });
                finalTableData[key] = Object.entries(schemeTypeGroup)
                    .map(([type, value]) => ({
                        cells: [
                            type,
                            <span
                                key={`${type}-val`}
                                className="justify-start text-neutral-gray-950 text-sm font-medium font-fira leading-tight"
                            >
                                {formatCurrency(value as number)}
                            </span>,
                            <span
                                key={`${type}-pct`}
                                className="justify-start text-neutral-gray-950 text-sm font-medium font-fira leading-tight"
                            >
                                {totalPortfolioValue > 0
                                    ? `${(
                                        ((value as number) / totalPortfolioValue) *
                                        100
                                    ).toFixed(2)}%`
                                    : "0.00%"}
                            </span>,
                        ],
                    }))
                    .sort((a, b) => {
                        const valA = parseFloat(
                            String(a.cells[1]).replace(/[^0-9.-]+/g, "")
                        );
                        const valB = parseFloat(
                            String(b.cells[1]).replace(/[^0-9.-]+/g, "")
                        );
                        return valB - valA;
                    });
            }
        }
        return {
            summaryItems: finalSummary,
            tableItems: finalTableData,
            itemKeys: Object.keys(finalSummary),
        };
    }, [table]);

    const dynamicTableColumns = useMemo(() => {
        const baseColumns = [
            { title: "Fund Types", key: "type" },
            { title: "Market Value", key: "marketValue" },
            { title: "Percentage", key: "percentage" },
        ];
        if (selectedKey && summaryItems[selectedKey]) {
            baseColumns[0].title = `${summaryItems[selectedKey].title} Fund Types`;
        }
        return baseColumns;
    }, [selectedKey, summaryItems]);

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

    return (
        <ClassificationTable
            title="Mutual Fund Category Breakdown"
            subTitle="Diversified mutual fund allocation across market caps and fund types"
            showTableTitle={false}
            isMobile={isMobile}
            summaryItems={summaryItems}
            tableItems={tableItems}
            tableColumns={dynamicTableColumns}
            selectedKey={selectedKey}
            onSelectKey={setSelectedKey}
            isExpanded={isExpanded}
            onToggleExpand={() => setIsExpanded(!isExpanded)}
        />
    );
}

export default MutualFundCategoryBreakdown;
