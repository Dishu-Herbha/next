import { getColorForLoan, getColorForInsurance } from "./colorMapperUtils";
import { CommonUtils } from "./commonUtils";

export class TableUtils {
  static createInsuranceRows(data: any[]) {
    return data
      .filter((item) => item.category !== "Total")
      .map((item) => ({
        color: getColorForInsurance(
          item.category.replace(" Insurance", "").toLowerCase()
        ),
        cells: [
          item.category.replace(" Insurance", ""),
          `${CommonUtils.formatCurrency(item.value)}`,
          "₹1.4K", // Premium placeholder (can be dynamic later)
        ],
      }));
  }

  static createLoanRows(data: any[]) {
    return data.map((item) => ({
      color: getColorForLoan(item.liability.replace(" Loan", "").toLowerCase()),
      cells: [
        item.liability.replace(" Loan", ""),
        `${CommonUtils.formatCurrency(item.outstanding_amount)}`,
        `${CommonUtils.formatCurrency(item.emi)}`,
        `${item.interest_rate}%`,
      ],
    }));
  }
}
