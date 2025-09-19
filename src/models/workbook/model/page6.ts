export interface WorkbookPage6 {
  data: Data;
}

export interface Data {
  next_Three_Months_Action_Plan: NextThreeMonthsActionPlan;
  featured_List: FeaturedList;
  fwp_date: string;
}

export interface FeaturedList {
  term_insurance: Insurance;
  health_insurance: Insurance;
  equity_mutual_funds: EquityMutualFunds;
  debt_mutual_funds: MutualFunds;
  hybrid_mutual_funds: MutualFunds;
  nps_scheme_e: EquityMutualFunds;
  nps_scheme_c: EquityMutualFunds;
  nps_scheme_g: EquityMutualFunds;
  credit_cards: CreditCards;
  housing_lenders: HousingLender[];
}

export interface CreditCards {
  table: CreditCardsTable[];
}

export interface CreditCardsTable {
  img_url: string;
  card_name: string;
  card_type: string;
  annual_fee: string;
  eligibility: string;
  best_suited_for: string;
  best_reward_points_conversion_rate: string;
  strengths: string[];
  weakness: string[];
}

export interface MutualFunds {
  table: DebtMutualFundsTable[];
}

export interface DebtMutualFundsTable {
  img_url: string;
  category: string;
  fund_name: string;
  investment_horizon: string;
  strengths: string[];
  weakness: string[];
}

export interface EquityMutualFunds {
  table: EquityMutualFundsTable[];
}

export interface EquityMutualFundsTable {
  category: string;
  fund_scheme: string;
  img_url: string;
  one_finance_score?: number;
  strengths: string[];
  weakness: string[] | null;
  id?: number;
}

export interface Insurance {
  table: HealthInsuranceTable[];
}

export interface HealthInsuranceTable {
  img_url: string;
  insurer: string;
  plan: string;
  pros: string[];
  cons: string[];
}

export interface HousingLender {
  lender_name: string;
  best_for: string;
  img_url: string;
  interest_rate: string;
  processing_fees: string;
  grievance_redressal_process: string;
  strengths: string[];
  weakness: string[];
}

export interface NextThreeMonthsActionPlan {
  table: NextThreeMonthsActionPlanTable[];
  comments: Comments;
  one_month_surplus: number;
}

export interface Comments {
  expense_and_Liability_Management: any[];
  asset_Allocation: any[];
  emergency_Planning: any[];
}

export interface NextThreeMonthsActionPlanTable {
  particular: string;
  amount: string;
}
