import { WorkbookPage5 } from "../model/page5";

export function mapToWorkbookPage5(data: any): WorkbookPage5 {
  return {
    table: data.table,
    total: data.total,
    comments1: data.comments1,
    comments2: data.comments2,
    mf_quality_score: data.mf_quality_score,
    mf_count: data.mf_count,
    mf_type: data.mf_type,
    mf_allocation: data.mf_allocation,
    mf_allocation_not_fetched: data.mf_allocation_not_fetched,
    equity_cap: data.equity_cap,
    mf_source: data.mf_source,
    mf_overlap: data.mf_overlap,
    mf_commission_projection: data.mf_commission_projection,
    mf_capital_gains_tax: data.mf_capital_gains_tax,
    mf_commission_till_date: data.mf_commission_till_date,
    insurancePolicyEvaluations: data.insurancePolicyEvaluations,
    insurance_policy_evaluation_comments:
      data.insurance_policy_evaluation_comments,
    insurance_total: data.insurance_total,
    recommendation_summary: data.recommendation_summary,
    net_savings: data.net_savings,
    surrender_value_sum: data.surrender_value_sum,
  };
}
