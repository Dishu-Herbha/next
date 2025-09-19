"use client";

import MutualFundTable from "@/app/dashboard/investments/components/MutualFundTable/MutualFundTable";
import { MfTable } from "@/models/workbook/model/page5";
import { CommonUtils } from "@/utils/commonUtils";
import React from "react";

interface TableColumn {
  title: React.ReactNode;
  hideOnMobile?: boolean;
}

interface TableRow {
  cells: (string | number | React.ReactNode)[];
}

interface Totals {
  scheme_name?: string;
  current_value?: string | number;
  total_sip?: string | number;
  fund_evaluation_score?: string | number;
  fund_evaluation_quality?: string | number;
  excess_annual_commission?: string | number;
}

interface MutualFundPortfolioProps {
  data?: MfTable[];
  totals?: Totals;
}

export default function MutualFundPortfolio({
  data,
  totals,
}: MutualFundPortfolioProps) {
  if (!data || data.length === 0) {
    return <p>No portfolio data available.</p>;
  }

  const columns: TableColumn[] = [
    { title: "Scheme Name" },
    { title: "Plan" },
    { title: "Category" },
    { title: "Scheme Type" },
    { title: "Current Value" },
    { title: "SIP" },
    {
      title: (
        <>
          1 Finance <br /> Score
        </>
      ),
    },
    { title: "Quality" },
    {
      title: (
        <>
          Excess Annual <br /> Commission
        </>
      ),
    },
  ];

  const rows: TableRow[] = data.map((item) => ({
    cells: [
      item.scheme_name,
      item.plan,
      item.category,
      item.scheme_type,
      CommonUtils.formatCurrency(Number(item.current_value)),
      CommonUtils.formatCurrency(Number(item.sip)),
      item.fund_evaluation_score,
      item.fund_evaluation_quality,
      CommonUtils.formatCurrency(Number(item.excess_annual_commission)),
    ],
  }));

  // Map API totals → footer
  const totalsRow = totals
    ? {
      current_value: CommonUtils.formatCurrency(Number(totals.current_value)),
      sip: CommonUtils.formatCurrency(Number(totals.total_sip)),
      fund_evaluation_score: totals.fund_evaluation_score,
      excess_annual_commission: CommonUtils.formatCurrency(
        Number(totals.excess_annual_commission)
      ),
    }
    : undefined;

  return (
    <div className="overflow-x-auto rounded-lg  shadow-[0px_1px_4px_rgba(12,12,13,0.05),0px_1px_4px_rgba(12,12,13,0.10)]">
      <MutualFundTable columns={columns} rows={rows} totals={totalsRow} />
    </div>
  );
}
