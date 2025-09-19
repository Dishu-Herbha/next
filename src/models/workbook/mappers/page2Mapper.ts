import { WorkbookPage2 } from "../model/page2";

export function mapToWorkbookPage2(data: any): WorkbookPage2 {
  return {
    workbook_Assets: {
      table: data.workbook_Assets.table,
      market_value_total: data.workbook_Assets.market_value_total,
      monthly_investments_total: data.workbook_Assets.monthly_investments_total,
      pie: data.workbook_Assets.pie,
      assets_total: data.workbook_Assets.assets_total,
    },
    workbook_Liabilities: {
      table: data.workbook_Liabilities.table,
      outstanding_balance_total:
        data.workbook_Liabilities.outstanding_balance_total,
      emi_total: data.workbook_Liabilities.emi_total,
      pie: data.workbook_Liabilities.pie,
      liabilities_total: data.workbook_Liabilities.liabilities_total,
    },
    workbook_Income: {
      income_table: data.workbook_Income.income_table,
      pie: data.workbook_Income.pie,
      total: data.workbook_Income.total,
      income_total: data.workbook_Income.income_total,
    },
    workbook_Expenses: {
      expenses_table: data.workbook_Expenses.expenses_table,
      pie: data.workbook_Expenses.pie,
    },
    workbook_Insurance: {
      insurance_table: data.workbook_Insurance.insurance_table,
      pie: data.workbook_Insurance.pie,
    },
    ideal_insurance: data.ideal_insurance,
  };
}
