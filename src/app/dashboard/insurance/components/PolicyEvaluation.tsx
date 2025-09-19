"use client";

import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import {
  InsuranceTotal,
  InsurancePolicyEvaluation,
} from "@/models/workbook/model/page5";
import { CommonUtils } from "@/utils/commonUtils";

type Totals = {
  premium: string;
  cover: string;
  bonus: string;
  paid: string;
};

interface PolicyDetailsProps {
  policyEvaluations: InsurancePolicyEvaluation[];
  totals: InsuranceTotal | null;
}

export default function PolicyDetails({
  policyEvaluations,
  totals,
}: PolicyDetailsProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!totals || policyEvaluations.length === 0) {
    return null; // Don't render anything if no data
  }

  const toggleExpand = () => setIsExpanded((prev) => !prev);
  const canExpand = policyEvaluations.length > 10;
  const displayedEvaluations = isExpanded
    ? policyEvaluations
    : policyEvaluations.slice(0, 10);

  const mappedTotals: Totals = {
    premium: totals.annual_premium,
    cover: totals.life_cover,
    bonus: totals.accrued_bonus,
    paid: totals.premium_till_date,
  };

  return (
    <div className="my-5">
      <h2 className="text-neutral-gray-950 text-lg font-medium font-fira leading-7 mb-3">
        Life Insurance Policy Evaluation{" "}
        <span className="text-neutral-gray-500 text-sm font-normal">
          (Excluding Term Insurance)
        </span>
      </h2>

      <div className="overflow-x-auto border border-neutral-gray-200 rounded-lg">
        <table className="min-w-[890px] w-full border-collapse text-left">
          <thead className="bg-gray-50 text-neutral-gray-700 text-sm">
            <tr>
              <th
                colSpan={6}
                className="p-3 text-center text-sm leading-tight text-neutral-gray-950 font-fira font-medium border border-neutral-gray-200 bg-blue-brand-50"
              >
                Policy Details
              </th>
              <th
                colSpan={2}
                className="p-3 text-center text-sm leading-tight text-neutral-gray-950 font-fira font-medium border border-neutral-gray-200 bg-blue-brand-50"
              >
                Policy Evaluation
              </th>
            </tr>
            <tr>
              {[
                "Policy Name",
                "Plan Type",
                "Start Date",
                "Policy Tenure",
                "Annual Premium",
                "Life Cover",
                "Accrued Bonus",
                "Premium Paid Till Date",
              ].map((title, idx) => (
                <th
                  key={idx}
                  className="p-3 text-neutral-gray-950 font-fira font-medium text-sm border border-neutral-gray-200 text-center bg-blue-brand-50 leading-tight"
                >
                  {title}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {displayedEvaluations.map((p, index) => {
              const bonusDisplay =
                p.accrued_bonus !== "-"
                  ? `${p.accrued_bonus.toLocaleString()}`
                  : "-";

              return (
                <tr
                  key={index}
                  className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
                >
                  <td className="p-3 text-neutral-gray-950 font-fira font-medium text-sm">
                    {p.policy_name}
                  </td>
                  <td className="p-3 text-neutral-gray-950 font-fira font-normal text-sm text-center">
                    {p.plan_type}
                  </td>
                  <td className="p-3 text-neutral-gray-950 font-fira font-normal text-sm text-center">
                    {CommonUtils.formatDate(p.start_date)}
                  </td>
                  <td className="p-3 text-neutral-gray-600 font-fira font-medium text-sm text-center">
                    {p.policy_tenure}
                  </td>
                  <td className="p-3 text-neutral-gray-950 font-fira font-medium text-sm text-center">
                    {p.annual_premium.toLocaleString()}
                  </td>
                  <td className="p-3 text-neutral-gray-950 font-fira font-medium text-sm text-center">
                    {p.life_cover.toLocaleString()}
                  </td>
                  <td
                    className={`p-3 text-sm font-fira font-medium text-center ${bonusDisplay !== "-"
                      ? "text-success-700"
                      : "text-neutral-gray-600"
                      }`}
                  >
                    {bonusDisplay}
                  </td>
                  <td className="p-3 text-neutral-gray-950 font-fira font-medium text-sm text-center">
                    {p.premium_till_date.toLocaleString()}
                  </td>
                </tr>
              );
            })}

            <tr className="bg-blue-brand-50">
              <td className="p-3 text-left font-fira font-medium text-sm text-neutral-gray-950 leading-tight">Total</td>
              <td className="p-3"></td>
              <td className="p-3"></td>
              <td className="p-3"></td>
              <td className="p-3 text-center font-fira font-medium text-sm text-neutral-gray-950 leading-tight">
                {mappedTotals.premium.toLocaleString()}
              </td>
              <td className="p-3 text-center font-fira font-medium text-sm text-neutral-gray-950 leading-tight">
                {mappedTotals.cover.toLocaleString()}
              </td>
              <td
                className={`p-3 text-sm font-fira font-medium text-center leading-tight ${mappedTotals.bonus !== "0"
                  ? "text-success-700"
                  : "text-neutral-gray-600"
                  }`}
              >
                {mappedTotals.bonus.toLocaleString()}
              </td>
              <td className="p-3 text-center font-fira font-medium text-sm text-neutral-gray-950 leading-tight">
                {mappedTotals.paid.toLocaleString()}
              </td>
            </tr>
          </tbody>
        </table>

        {canExpand && (
          <div className="w-full p-3 bg-blue-brand-50 outline outline-1 outline-offset-[-1px] outline-blue-brand-200 inline-flex justify-center items-center overflow-hidden">
            <button
              onClick={toggleExpand}
              className="flex justify-center items-center gap-2 w-full text-neutral-gray-950 font-medium text-base font-fira leading-normal"
            >
              {isExpanded ? "View Less" : "View All"}
              {isExpanded ? <FaChevronUp /> : <FaChevronDown />}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
