export interface TotalMutualFund {
  scheme_name: string;
  current_value: string;
  total_sip: string;
  fund_evaluation_score: string;
  excess_annual_commission: string;
}

export interface MFQualityScore {
  title: string;
  value: string;
}

export interface MFType {
  title: string;
  value: number;
  percentage: string;
}

export interface MFAllocation {
  id: number;
  title: string;
  percantage: string;
  value: string;
}

export interface EquityCap {
  id: number;
  title: string;
  percantage: string;
  value: string;
}

export interface MFCount {
  mf_count: number;
  comment: string;
}

export interface InsuranceTotal {
  policy_name: string;
  annual_premium: string;
  life_cover: string;
  accrued_bonus: string;
  premium_till_date: string;
  premium_payable: string;
  surrender_value: string;
}

export interface RecommendationSummary {
  title: string;
  cover: string;
  annual_premium: string;
}

export interface MfOverlap {
  fund1: string;
  fund2: string;
  overlap: number;
}

export interface MfTable {
  scheme_name: string;
  plan: string;
  category: string;
  scheme_type: string;
  current_value: string;
  fund_evaluation_score: string;
  fund_evaluation_quality: string;
  excess_annual_commission: string;
  sip: string;
}
export interface WorkbookPage5 {
  table: MfTable[];
  total: TotalMutualFund;
  comments1: string[];
  comments2: string[];
  mf_quality_score: MFQualityScore[];
  mf_count: MFCount;
  mf_type: MFType[];
  mf_allocation: MFAllocation[];
  mf_allocation_not_fetched: boolean;
  equity_cap: EquityCap[];
  mf_source: string;
  mf_overlap: MfOverlap[];
  mf_commission_projection: any;
  mf_capital_gains_tax: any;
  mf_commission_till_date: number;
  insurancePolicyEvaluations: InsurancePolicyEvaluation[];
  insurance_policy_evaluation_comments: any[];
  insurance_total: InsuranceTotal;
  recommendation_summary: RecommendationSummary[];
  net_savings: string;
  surrender_value_sum: string;
}

export interface InsurancePolicyEvaluation {
  id: number;
  policy_name: string;
  li_hi_category_id: number;
  plan_type: string;
  start_date: string;
  policy_tenure: string;
  annual_premium: string;
  life_cover: string;
  accrued_bonus: string;
  premium_till_date: string;
  premium_payable: string;
  suggested_action: string;
  surrender_value: string;
  scenario: number;
  premium_payment_mode_id: number;
}