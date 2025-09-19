"use client";

import { Policy } from "@/models/workbook/model/surrenderImpact";
import { CommonUtils } from "@/utils/commonUtils";
import Image from "next/image";
import { useState } from "react";
import StyledTable, { TableColumn, TableRow } from "./table";

interface SurrenderBottomSectionProps {
  surrenderImpact: {
    status: number;
    data: Policy[];
    message?: string;
    error?: string;
    stackTrace?: string;
  };
}

export default function SurrenderBottomSection({
  surrenderImpact,
}: SurrenderBottomSectionProps) {
  const [expanded, setExpanded] = useState(false);

  // 👉 Define table columns
  const columns: TableColumn[] = [
    { title: "Policy Name" },
    { title: "Insurance Type" },
    { title: "Action Taken" },
    {
      title: (
        <div className="text-left">
          Last
          <br />
          Updated On
        </div>
      ),
    },
    {
      title: (
        <div className="text-left">
          Surrender
          <br />
          Received
        </div>
      ),
    },
    {
      title: (
        <div className="text-left">
          Annual
          <br />
          Premium
          <br />
          Saved
        </div>
      ),
    },
    {
      title: (
        <div className="text-left">
          Commission
          <br />
          Saved
        </div>
      ),
    },
  ];

  // 👉 Extract policies array
  const impactArray: Policy[] = Array.isArray(surrenderImpact?.data)
    ? surrenderImpact.data
    : [];

  // 👉 Convert API data into StyledTable rows
  const rows: TableRow[] = impactArray.map((item) => ({
    cells: [
      item.policy_name ?? "-",
      item.plan_type ?? "-",
      item.action_taken ?? "-",
      item.last_updated_at
        ? new Date(item.last_updated_at).toLocaleDateString()
        : "-",
      CommonUtils.formatIndianCurrency(Number(item.surrender_val_received)) ??
        "-",
      CommonUtils.formatIndianCurrency(Number(item.premium_saved)) ?? "-",
      CommonUtils.formatIndianCurrency(Number(item.commission_saved)) ?? "-",
    ],
  }));

  // 👉 Add footer row with totals
  if (impactArray.length > 0) {
    const totalPremium = impactArray.reduce(
      (sum, p) => sum + Number(p.premium_saved || 0),
      0
    );
    const totalSurrenderReceived = impactArray.reduce((sum, p) => {
      const value = p.surrender_val_received || 0;
      const num = Number(value);

      return isNaN(num) ? sum : sum + num;
    }, 0);

    const totalCommission = impactArray.reduce(
      (sum, p) => sum + Number(p.commission_saved || 0),
      0
    );

    rows.push({
      isFooter: true,
      cells: [
        "Total",
        "",
        "",
        "",
        CommonUtils.formatIndianCurrency(Number(totalSurrenderReceived)),
        CommonUtils.formatIndianCurrency(Number(totalPremium)),
        CommonUtils.formatIndianCurrency(Number(totalCommission)),
      ],
    });
  }

  return (
    <div>
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center justify-center gap-2 w-full"
      >
        <span className="text-netural-gray-950 text-base font-medium font-fira leading-normal">
          View Surrendered Policy Details
        </span>
        <Image
          src={expanded ? "/icons/up-icon.svg" : "/icons/down-icon.svg"}
          alt="Toggle Icon"
          width={24}
          height={24}
        />
      </button>

      {expanded && rows.length > 0 && (
        <div className="mt-4 rounded-lg text-sm text-gray-700">
          <StyledTable columns={columns} rows={rows} />
        </div>
      )}
    </div>
  );
}
