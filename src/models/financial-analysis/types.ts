export interface FinancialAnalysisMetric {
  scoring_metrics: string;
  financial_score: string;
  ideal_range: string;
  ideal_value_range: string;
  ideal_per: string;
  ideal_value: string;
  user_actual_per: string;
  user_value: string;
  var_per: string;
  var_value: string;
  guidance: string | null;
  fbs_metrics: string;
  category_id: string;
  color: string;
}

export interface ExpenseLiabilityManagement {
  expense_liability_management: FinancialAnalysisMetric[];
  weightage: number;
}

export interface AssetsAllocation {
  assets_allocation: FinancialAnalysisMetric[];
  weightage: number;
}

export interface EmergencyPlanning {
  emergency_planning: FinancialAnalysisMetric[];
  weightage: number;
}

export interface FinancialAnalysisData {
  expense_Liability_Management: ExpenseLiabilityManagement;
  assets_Allocation: AssetsAllocation;
  emergency_Planning: EmergencyPlanning;
  net_worth: string;
  credit_score: string;
  credit_cards_list: any[];
}

export interface FinancialAnalysisApiResponse {
  status: number;
  message: string;
  error: string;
  stackTrace: string;
  data: FinancialAnalysisData;
}
