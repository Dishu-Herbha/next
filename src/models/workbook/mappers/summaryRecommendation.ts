import { WorkbookSummaryRecommendation } from "../model/summaryRecommendation";

export function mapToWorkbookSummaryRecommendation(
  data: any
): WorkbookSummaryRecommendation {
  return {
    total_policy: data.total_policy,
    total_sum_assured: data.total_sum_assured,
    total_premium: data.total_premium,
    continue_policy: data.continue_policy,
    continue_sum_assured: data.continue_sum_assured,
    continue_premium: data.continue_premium,
    stop_total: data.stop_total,
    stop_sum_assured: data.stop_sum_assured,
    stop_premium: data.stop_premium,
    additional_recommended_premium: data.additional_recommended_premium,
    existing_cover: data.existing_cover,
    recommendended_cover: data.recommendended_cover,
    additional_cover: data.additional_cover,
  };
}
