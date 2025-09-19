// export interface LoansApiResponse {
//   status: number;
//   data: LoansData;
//   message: string;
//   error: string;
//   stackTrace: string;
// }

export interface LoansData {
  loans: Loan[];
  credit_cards: any[];
  credit_score: string;
  loan_validations: LoanValidation[];
}

export interface Loan {
  category_id: number;
  category_name: string;
  outstanding_amount: number;
  pending_tenure: number;
  monthly_installment: number;
  account_age: number | null;
  interest_rate: number;
}

export interface LoanValidation {
  id: number;
  category_id: number;
  category_name: string;
  acc_age_tenure: number;
  int_rate: string;
  is_active: boolean;
}
