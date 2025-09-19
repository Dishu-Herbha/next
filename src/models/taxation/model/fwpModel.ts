export interface EOSWorkbookFwpApiResponse {
  customerCode: string;
  userCode: string;
  financialYear: string;
  incomeDetails: IncomeDetails;
  taxRegime: "old" | "new";
  oldRegimeTax: TaxRegimeDetails;
  newRegimeTax: TaxRegimeDetails;
  potentialTaxSavings: number;
  potentialAdditionalInvestment: number;
  actionList: { action: string }[];
  deductionTable: {
    allowedTotalDeductions: number;
    potentialTotalDeductions: number;
    deductionsData: any[];
  };
  recommendedOldRegimeTax: RecommendedTaxRegimeDetails;
  recommendedNewRegimeTax: RecommendedTaxRegimeDetails;
  showPopUp80ccd2: boolean;
}

export interface IncomeDetails {
  salaryIncome: number;
  basicSalary: number;
  businessIncome: number;
  additionalIncome: number;
  _80ccd2Details: Record<string, any>;
  additionalIncomeTooltip: AdditionalIncomeTooltip;
}

export interface AdditionalIncomeTooltip {
  interestFromSavingAcc: number;
  otherIncome: number;
  dividendIncome: number;
  interestFromFdOthers: number;
  rentalIncome: number;
}

export interface RecommendedTaxRegimeDetails {
  taxableIncome: number;
  deductionClaimed: number;
  nonTaxableIncome: number;
  standardDeduction: number;
  totalTaxPayable: number;
  effectiveTaxRate: number;
  taxRegime: string;
  isRecommended: boolean;
}

export interface TaxRegimeDetails {
  taxableIncome: number;
  deductionClaimed: number;
  nonTaxableIncome: number;
  standardDeduction: number;
  totalTaxPayable: number;
  effectiveTaxRate: number;
  idealTaxRegime: boolean;
}
