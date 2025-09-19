// --- NEW INTERFACES FOR NESTED DATA ---

export interface Note {
  title: string;
  comment_id: number;
  created_by: string;
  created_on: string;
  notes: string;
  is_disabled: boolean;
}

export interface BuildingPhase {
  age_group: string;
  phases: string[];
}

export interface FinancialAssets {
  total_current_investment: number;
  total_monthly_investment: number;
}

export interface FinancialLiabilities {
  total_outstanding_amount: number;
  total_monthly_installment: number;
}

export interface FinancialInsurances {
  total_current_investment: number;
  total_yearly_investment: number;
}

export interface FinancialIncome {
  total_yearly_income: number;
  salary_income: number;
  business_income: number;
  rental_income: number;
  divident_income: number;
  interest_from_saving_account: number;
  interest_from_fb_and_others: number;
  others: number;
}

export interface ExpenseBreakup {
  category_id: number;
  amount: number;
  frequency: number;
  cycle: number;
  category_name: string;
  parent_category_id: number;
  parent_category_name: string;
}

export interface FinancialExpense {
  total_yearly_expenses: number;
  house_hold_lifestyle: number;
  tax: number;
  expense_breakup: ExpenseBreakup[];
}

export interface Attendance {
  name: string;
  id: number;
}

// --- UPDATED INTERFACES ---

export interface MeetingDetail {
  is_active: boolean;
  meeting_name: string;
  meeting_url: string;
  start_time: string;
  end_time: string;
  meeting_status: string;
  meeting_id: string; // Was number, should be string (UUID)
  meeting_location_type: string;
  meeting_city: string;
  meeting_location: string;
  created_at: string;
  host: string; // Was meeting_host
  is_status_update: boolean;
  is_cancelled: boolean;
  is_rescheduled: boolean;
  cycle: string;
  attendance_name: string;
  reason: string;
  product_list: any[]; // Type can be refined if product structure is known
  attendance: Attendance[];
  meeting_category_id: number;
  is_adhoc_meet: boolean;
}

export interface Report {
  value: string;
  updated_at: string;
  report_link: string;
  doc_sent_count: number;
  sent_at?: string; // Optional as it's not in all report types
}

export interface CustomerDetails {
  member_id: string;
  kyc_status: string;
  Source: string;
  first_name: string;
  last_name: string | null;
  city: string;
  state: string;
  country: string;
  dob: string;
  occupation: string;
  education: string;
  email: string;
  gender: string;
  marital_status: string;
  mobile_number: string;
  money_sign: string;
  retirement_age: number;
  fbs: number;
  is_fbs_generated: boolean;
  age: number;
  fc_profile_link: string | null;
  qfa_profile_link: string | null;
  execution_profile_link: string | null;
  qfa_name: string;
  fc_name: string;
  execution_name: string;
  cohort_group: string;
}

export interface FinancialDetails {
  assets: FinancialAssets;
  liabilities: FinancialLiabilities;
  insurances: FinancialInsurances;
  income: FinancialIncome;
  expense: FinancialExpense;
  networth?: number; // Kept as optional
}

export interface CKYCValidation {
  isFetched: boolean;
  pan: string;
  mobile: string;
  esign_email: string;
  digio_email: string;
  ria_status: string;
  ckyc_status: string;
  kra_status: string;
  kra_error: string;
  ckyc_error: string;
  kra_err_catgery_id: number | null;
  kra_err_data_count: number | null;
  pan_name: string;
  pan_valid?: boolean; // Kept as optional
  pan_verified?: boolean; // Kept as optional
  aadhar_verified?: boolean; // Kept as optional
}

export interface CustomerAllDetailsApiResponse {
  referral_code: string;
  referral_code_valid_till: string;
  referral_code_expired: boolean;
  referral_code_perk: string;
  referral_code_company: string;
  industry_name: string;
  organisation_name: string;
  adhoc_meeting_details: any | null; // Type can be refined if structure is known
  is_paid: boolean;
  is_priority: boolean;
  app_version: string;
  is_nda_sent: boolean;
  nda_sent_count: number;
  customer_status: string;
  fwp_send_date: string;
  data_ready_date: string;
  is_data_gathering_started: boolean;
  is_data_collected: boolean;
  total_pendings: number;
  data_gathering_stage: number;
  latest_fwp_report_send_count: number;
  customer_notes: Note[];
  cycle: string;
  button_visible: boolean;
  gen_profile: string;
  gen_last_updated_at: string;
  building_phase: BuildingPhase;
  data_ready_visible: boolean;
  is_payment_visible: boolean;
  customer: CustomerDetails;
  meeting_details: MeetingDetail[];
  fwp_reports: Report[];
  member_reports: Report[];
  financial_details: FinancialDetails;
  ckyc_validation: CKYCValidation;
}
