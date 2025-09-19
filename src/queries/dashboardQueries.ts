import { CustomerAllDetailsApiResponse } from "@/models/customer/types/CustomerProfileSummaryModel";
import { PolicyEvaluation } from "@/models/customer/types/policyEvaluation";
import { FinancialAnalysisApiResponse } from "@/models/financial-analysis/types";
import { CommissionLossData } from "@/models/insurance/model/commissionLoss";
import { EOSWorkbookFwpApiResponse } from "@/models/taxation/model/fwpModel";
import { LoansData } from "@/models/workbook/model/loans";
import { WorkbookPage1 } from "@/models/workbook/model/page1";
import { WorkbookPage2 } from "@/models/workbook/model/page2";
import { WorkbookPage3 } from "@/models/workbook/model/page3";
import { WorkbookPage5 } from "@/models/workbook/model/page5";
import { WorkbookPage6 } from "@/models/workbook/model/page6";
import { WorkbookSummaryRecommendation } from "@/models/workbook/model/summaryRecommendation";

const API_BASE = "/api/dashboard";

export const fetchWorkbookPage1 = async (userCode: string) => {
  const res = await fetch(`${API_BASE}/workbookPage1?user_code=${userCode}`);
  if (!res.ok) throw new Error("Failed to fetch workbook page 1");
  return res.json() as Promise<WorkbookPage1>;
};

export const fetchWorkbookPage2 = async (userCode: string) => {
  const res = await fetch(`${API_BASE}/workbookPage2?user_code=${userCode}`);
  if (!res.ok) throw new Error("Failed to fetch workbook page 2");
  return res.json() as Promise<WorkbookPage2>;
};

export const fetchWorkbookPage3 = async (customerCode: string) => {
  const res = await fetch(
    `${API_BASE}/workbookPage3?user_code=${customerCode}`
  );
  if (!res.ok) throw new Error("Failed to fetch workbook page 3");
  return res.json() as Promise<WorkbookPage3>;
};
export const fetchWorkbookPage6 = async (userCode: string) => {
  const res = await fetch(`${API_BASE}/workbookPage6?user_code=${userCode}`);
  if (!res.ok) throw new Error("Failed to fetch workbook page 6");
  return res.json() as Promise<WorkbookPage6>;
};

export const fetchAllDetails = async (
  userCode: string,
  customerCode: string
) => {
  const res = await fetch(
    `${API_BASE}/customerAllDetails?user_code=${userCode}&customer_code=${customerCode}`
  );
  if (!res.ok) throw new Error("Failed to fetch customer all details");
  return res.json() as Promise<CustomerAllDetailsApiResponse>;
};

export const fetchFWP = async (customerCode: string) => {
  const res = await fetch(
    `${API_BASE}/eosWorkbookFwp?customer_code=${customerCode}&is_for_fwp=false`
  );
  if (!res.ok) throw new Error("Failed to fetch FWP data");
  return res.json() as Promise<EOSWorkbookFwpApiResponse>;
};

export const fetchWorkbookPage5 = async (userCode: string) => {
  const res = await fetch(`${API_BASE}/workbookPage5?user_code=${userCode}`);
  if (!res.ok) throw new Error("Failed to fetch workbook page 5");
  return res.json() as Promise<WorkbookPage5>;
};

export const fetchSummaryRecommendation = async (customerCode: string) => {
  const res = await fetch(
    `${API_BASE}/workbookSummaryRecommendation?customer_code=${customerCode}`
  );
  if (!res.ok) throw new Error("Failed to fetch summary recommendation");
  return res.json() as Promise<WorkbookSummaryRecommendation>;
};

export const fetchPolicyEvaluation = async (customerCode: string) => {
  const res = await fetch(
    `${API_BASE}/policyEvaluation?customer_code=${customerCode}`
  );
  if (!res.ok) throw new Error("Failed to fetch policy evaluation");
  return res.json() as Promise<PolicyEvaluation>;
};

export const fetchSurrenderImpact = async (customerCode: string) => {
  const res = await fetch(
    `${API_BASE}/surrenderImpact?customer_code=${customerCode}`
  );
  if (!res.ok) throw new Error("Failed to fetch surrender impact");
  return res.json();
};
export const fetchCreditScore = async (userCode: string) => {
  const res = await fetch(`${API_BASE}/creditScore?user_code=${userCode}`);
  if (!res.ok) throw new Error("Failed to fetch loans");
  return res.json() as Promise<LoansData>;
};

export const fetchFinancialAnalysis = async (userCode: string) => {
  const res = await fetch(
    `${API_BASE}/financialAnalysis?user_code=${userCode}`
  );
  if (!res.ok) throw new Error("Failed to fetch financial analysis");
  return res.json() as Promise<FinancialAnalysisApiResponse>;
};
export const fetchCommissionLoss = async (userCode: string) => {
  const res = await fetch(`${API_BASE}/commissionLoss?user_code=${userCode}`);
  if (!res.ok) throw new Error("Failed to fetch commission loss data");
  return res.json() as Promise<CommissionLossData>;
};
