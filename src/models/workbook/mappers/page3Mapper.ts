import { WorkbookPage3 } from "../model/page3";

export function mapToWorkbookPage3(data: any): WorkbookPage3 {
  return {
    net_worth_projections: {
      networth_projection: {
        table: data.net_worth_projections?.networth_projection?.table || [],
        workbook_retirement:
          data.net_worth_projections?.networth_projection
            ?.workbook_retirement || [],
      },
      default_projection:
        data.net_worth_projections?.default_projection || false,
    },
    liability_Management: {
      table: data.liability_Management?.table || [],
      total: data.liability_Management?.total || {
        liability_type: "",
        current_liability_distribution_outstanding_percentage: "0",
        current_liability_distribution_emi_percentage: "0",
        suggested_loan_size_range: "",
        suggested_emi_range: "",
      },
      comments: data.liability_Management?.comments || [],
    },
  };
}
