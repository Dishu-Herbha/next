import {
  EOSWorkbookFwpApiResponse,
  IncomeDetails,
  RecommendedTaxRegimeDetails,
  TaxRegimeDetails,
} from "../model/fwpModel";

export function mapToEOSWorkbookFwp(raw: any): EOSWorkbookFwpApiResponse {
  return {
    customerCode: raw.customer_code,
    userCode: raw.user_code,
    financialYear: raw.financial_year,
    incomeDetails: mapIncomeDetails(raw.income_details),
    taxRegime: raw.tax_regime,
    oldRegimeTax: mapTaxRegimeDetails(raw.old_regime_tax),
    newRegimeTax: mapTaxRegimeDetails(raw.new_regime_tax),
    potentialTaxSavings: raw.potential_tax_savings,
    potentialAdditionalInvestment: raw.potential_additional_investment,
    actionList: raw.action_list ?? [],
    deductionTable: {
      allowedTotalDeductions:
        raw.deduction_table?.allowed_total_deductions ?? 0,
      potentialTotalDeductions:
        raw.deduction_table?.potential_total_deductions ?? 0,
      deductionsData: raw.deduction_table?.deductions_data ?? [],
    },
    recommendedOldRegimeTax: mapRecommendedTaxRegimeDetails(
      raw.recommended_old_regime_tax
    ),
    recommendedNewRegimeTax: mapRecommendedTaxRegimeDetails(
      raw.recommended_new_regime_tax
    ),
    showPopUp80ccd2: raw.show_pop_up_80ccd2 ?? false,
  };
}

function mapIncomeDetails(raw: any): IncomeDetails {
  return {
    salaryIncome: raw.salary_income,
    basicSalary: raw.basic_salary,
    businessIncome: raw.business_income,
    additionalIncome: raw.additional_income,
    _80ccd2Details: raw["80_ccd2_details"] ?? {},
    additionalIncomeTooltip: {
      interestFromSavingAcc:
        raw.additional_income_tooltip?.interest_from_saving_acc ?? 0,
      otherIncome: raw.additional_income_tooltip?.other_income ?? 0,
      dividendIncome: raw.additional_income_tooltip?.dividend_income ?? 0,
      interestFromFdOthers:
        raw.additional_income_tooltip?.interest_from_fd_others ?? 0,
      rentalIncome: raw.additional_income_tooltip?.rental_income ?? 0,
    },
  };
}

function mapTaxRegimeDetails(raw: any): TaxRegimeDetails {
  return {
    taxableIncome: raw.taxable_income,
    deductionClaimed: raw.deduction_claimed,
    nonTaxableIncome: raw.non_taxable_income,
    standardDeduction: raw.standard_deduction,
    totalTaxPayable: raw.total_tax_payable,
    effectiveTaxRate: raw.effective_tax_rate,
    idealTaxRegime: raw.ideal_tax_regime,
  };
}

function mapRecommendedTaxRegimeDetails(raw: any): RecommendedTaxRegimeDetails {
  return {
    taxableIncome: raw.taxable_income,
    deductionClaimed: raw.deduction_claimed,
    nonTaxableIncome: raw.non_taxable_income,
    standardDeduction: raw.standard_deduction,
    totalTaxPayable: raw.total_tax_payable,
    effectiveTaxRate: raw.effective_tax_rate,
    taxRegime: raw.tax_regime,
    isRecommended: raw.is_recommended,
  };
}
