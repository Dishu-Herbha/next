export interface WorkbookSummaryRecommendation {
  total_policy: number;
  total_sum_assured: number;
  total_premium: number;
  continue_policy: number;
  continue_sum_assured: number;
  continue_premium: number;
  stop_total: number;
  stop_sum_assured: number;
  stop_premium: number;
  additional_recommended_premium: number | null;
  existing_cover: number;
  recommendended_cover: number;
  additional_cover: number;
}
