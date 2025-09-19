export interface NetWorthProjectionTableItem {
  year: number;
  cnwt: number;
  nwtet: number;
  nwtet_with: number;
}

export interface WorkbookRetirementItem {
  name: string;
  month_year: string;
  value: string;
  with_value: string | null;
}

export interface NetWorthProjections {
  networth_projection: {
    table: NetWorthProjectionTableItem[];
    workbook_retirement: WorkbookRetirementItem[];
  };
  default_projection: boolean;
}

export interface LiabilityManagementTableItem {
  liability_type: string;
  current_liability_distribution_outstanding_percentage: string;
  current_liability_distribution_emi_percentage: string;
  suggested_loan_size_range: string;
  suggested_emi_range: string;
}

export interface LiabilityManagementTotal {
  liability_type: string;
  current_liability_distribution_outstanding_percentage: string;
  current_liability_distribution_emi_percentage: string;
  suggested_loan_size_range: string;
  suggested_emi_range: string;
}

export interface LiabilityManagement {
  table: LiabilityManagementTableItem[];
  total: LiabilityManagementTotal;
  comments: string[];
}

export interface WorkbookPage3 {
  net_worth_projections: NetWorthProjections;
  liability_Management: LiabilityManagement;
}
