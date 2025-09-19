export interface NpsDetail {
  nps_percent_value: number;
  description: string;
  category_id: number;
  category_name: string;
  parent_category_id: number;
}

export interface Asset {
  asset: string;
  percentage: string;
  yield_percentage: string;
  asset_class: string;
  market_value: string;
  monthly_investments: string;
  nps_details: NpsDetail[];
}

export interface PieData {
  particular: string;
  percentage: string;
}

export interface TotalData {
  category: string;
  value: string;
}

export interface WorkbookAssets {
  table: Asset[];
  market_value_total: string;
  monthly_investments_total: string;
  pie: PieData[];
  assets_total: TotalData[];
}

export interface Liability {
  category_id: number;
  liability: string;
  liability_category: string;
  account_age_in_months: number;
  pending_months: number;
  outstanding_amount: string;
  emi: string;
  interest_rate: string;
}

export interface WorkbookLiabilities {
  table: Liability[];
  outstanding_balance_total: string;
  emi_total: string;
  pie: PieData[];
  liabilities_total: TotalData[];
}

export interface IncomeCategory {
  category: string;
  value: string;
}

export interface WorkbookIncome {
  income_table: IncomeCategory[];
  pie: PieData[];
  total: string;
  income_total: TotalData[];
}

export interface Expense {
  category: string;
  value: string;
}

export interface WorkbookExpenses {
  expenses_table: Expense[];
  pie: PieData[];
}

export interface Insurance {
  category: string;
  value: string;
}

export interface WorkbookInsurance {
  insurance_table: Insurance[];
  pie: PieData[];
}

export interface IdealInsurance {
  name: string;
  cover: string;
}

export interface WorkbookPage2 {
  workbook_Assets: WorkbookAssets;
  workbook_Liabilities: WorkbookLiabilities;
  workbook_Income: WorkbookIncome;
  workbook_Expenses: WorkbookExpenses;
  workbook_Insurance: WorkbookInsurance;
  ideal_insurance: IdealInsurance[];
}
