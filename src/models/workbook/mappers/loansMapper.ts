import { LoansData } from "../model/loans";

export function mapToLoansData(data: any): LoansData {
  return {
    loans: data.loans || [],
    credit_cards: data.credit_cards || [],
    credit_score: data.credit_score || "-",
    loan_validations: data.loan_validations || [],
  };
}
