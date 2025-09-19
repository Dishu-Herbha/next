import { CustomerAllDetailsApiResponse } from "../types/CustomerProfileSummaryModel";

// ---------- Helpers (low-level) ----------

// 1) toStr — remove nested ternary
const toStr = (v: unknown, fallback = ""): string => {
  if (typeof v === "string") return v;
  if (v == null) return fallback;
  return String(v);
};

// 2) toStrOrNull — (not nested, but convert to statement to satisfy the “extract” ask)
const toStrOrNull = (v: unknown): string | null => {
  if (v == null) return null;
  return toStr(v);
};

// 3) toBool — remove nested ternaries by early returns
const toBool = (v: unknown, fallback = false): boolean => {
  if (typeof v === "boolean") return v;
  if (v == null) return fallback;
  if (v === "true") return true;
  return !!v;
};

const toNum = (v: unknown, fallback = 0): number => {
  if (typeof v === "number" && Number.isFinite(v)) return v;
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
};

const arr = <T = unknown>(v: unknown): T[] =>
  Array.isArray(v) ? (v as T[]) : [];

// ---------- Shapes used in your interfaces ----------
// Keep these decoupled from API "any" to centralize coercion.

const mapNote = (n: any = {}) => ({
  title: toStr(n.title),
  comment_id: toNum(n.comment_id),
  created_by: toStr(n.created_by),
  created_on: toStr(n.created_on),
  notes: toStr(n.notes),
  is_disabled: toBool(n.is_disabled),
});

const mapBuildingPhase = (b: any = {}) => ({
  age_group: toStr(b.age_group),
  phases: arr<string>(b.phases).map(toStrOrNull),
});

// ---- Financials ----
const mapFinancialAssets = (a: any = {}) => ({
  total_current_investment: toNum(a.total_current_investment),
  total_monthly_investment: toNum(a.total_monthly_investment),
});

const mapFinancialLiabilities = (l: any = {}) => ({
  total_outstanding_amount: toNum(l.total_outstanding_amount),
  total_monthly_installment: toNum(l.total_monthly_installment),
});

const mapFinancialInsurances = (i: any = {}) => ({
  total_current_investment: toNum(i.total_current_investment),
  total_yearly_investment: toNum(i.total_yearly_investment),
});

const mapExpenseBreakup = (e: any = {}) => ({
  category_id: toNum(e.category_id),
  amount: toNum(e.amount),
  frequency: toNum(e.frequency),
  cycle: toNum(e.cycle),
  category_name: toStr(e.category_name),
  parent_category_id: toNum(e.parent_category_id),
  parent_category_name: toStr(e.parent_category_name),
});

const mapFinancialExpense = (e: any = {}) => ({
  total_yearly_expenses: toNum(e.total_yearly_expenses),
  house_hold_lifestyle: toNum(e.house_hold_lifestyle),
  tax: toNum(e.tax),
  expense_breakup: arr(e.expense_breakup).map(mapExpenseBreakup),
});

const mapFinancialIncome = (i: any = {}) => ({
  total_yearly_income: toNum(i.total_yearly_income),
  salary_income: toNum(i.salary_income),
  business_income: toNum(i.business_income),
  rental_income: toNum(i.rental_income),
  divident_income: toNum(i.divident_income), // keeping your field name
  interest_from_saving_account: toNum(i.interest_from_saving_account),
  interest_from_fb_and_others: toNum(i.interest_from_fb_and_others),
  others: toNum(i.others),
});

const mapFinancialDetails = (f: any = {}) => ({
  assets: mapFinancialAssets(f.assets),
  liabilities: mapFinancialLiabilities(f.liabilities),
  insurances: mapFinancialInsurances(f.insurances),
  income: mapFinancialIncome(f.income),
  expense: mapFinancialExpense(f.expense),
  networth: f.networth == null ? undefined : toNum(f.networth),
});

// ---- Meetings ----
const mapAttendance = (a: any = {}) => ({
  name: toStr(a.name),
  id: toNum(a.id),
});

const mapMeeting = (m: any = {}) => ({
  is_active: toBool(m.is_active),
  meeting_name: toStr(m.meeting_name),
  meeting_url: toStr(m.meeting_url),
  start_time: toStr(m.start_time),
  end_time: toStr(m.end_time),
  meeting_status: toStr(m.meeting_status),
  meeting_id: toStr(m.meeting_id), // string as per interface (UUID)
  meeting_location_type: toStr(m.meeting_location_type),
  meeting_city: toStr(m.meeting_city),
  meeting_location: toStr(m.meeting_location),
  created_at: toStr(m.created_at),
  host: toStr(m.host), // normalized from meeting_host → host upstream
  is_status_update: toBool(m.is_status_update),
  is_cancelled: toBool(m.is_cancelled),
  is_rescheduled: toBool(m.is_rescheduled),
  cycle: toStr(m.cycle),
  attendance_name: toStr(m.attendance_name),
  reason: toStr(m.reason),
  product_list: arr(m.product_list),
  attendance: arr(m.attendance).map(mapAttendance),
  meeting_category_id: toNum(m.meeting_category_id),
  is_adhoc_meet: toBool(m.is_adhoc_meet),
});

// ---- Reports ----
const mapFwpReport = (r: any = {}) => ({
  value: toStr(r.value),
  updated_at: toStr(r.updated_at),
  report_link: toStr(r.report_link),
  doc_sent_count: toNum(r.doc_sent_count),
  sent_at: r.sent_at == null ? undefined : toStr(r.sent_at),
});

const mapMemberReport = (r: any = {}) => ({
  value: toStr(r.value),
  updated_at: toStr(r.updated_at),
  report_link: toStr(r.report_link),
  doc_sent_count: toNum(r.doc_sent_count),
});

// ---- Customer ----
const mapCustomer = (c: any = {}) => ({
  member_id: toStr(c.member_id),
  kyc_status: toStr(c.kyc_status),
  Source: toStr(c.Source),
  first_name: toStr(c.first_name),
  last_name: c.last_name == null ? null : toStr(c.last_name),
  city: toStr(c.city),
  state: toStr(c.state),
  country: toStr(c.country),
  dob: toStr(c.dob),
  occupation: toStr(c.occupation),
  education: toStr(c.education),
  email: toStr(c.email),
  gender: toStr(c.gender),
  marital_status: toStr(c.marital_status),
  mobile_number: toStr(c.mobile_number),
  money_sign: toStr(c.money_sign),
  retirement_age: toNum(c.retirement_age),
  fbs: toNum(c.fbs),
  is_fbs_generated: toBool(c.is_fbs_generated),
  age: toNum(c.age),
  fc_profile_link: c.fc_profile_link == null ? null : toStr(c.fc_profile_link),
  qfa_profile_link:
    c.qfa_profile_link == null ? null : toStr(c.qfa_profile_link),
  execution_profile_link:
    c.execution_profile_link == null ? null : toStr(c.execution_profile_link),
  qfa_name: toStr(c.qfa_name),
  fc_name: toStr(c.fc_name),
  execution_name: toStr(c.execution_name),
  cohort_group: toStr(c.cohort_group),
});

// ---- CKYC ----
const mapCkycValidation = (c: any = {}) => ({
  isFetched: toBool(c.isFetched),
  pan: toStr(c.pan),
  mobile: toStr(c.mobile),
  esign_email: toStr(c.esign_email),
  digio_email: toStr(c.digio_email),
  ria_status: toStr(c.ria_status),
  ckyc_status: toStr(c.ckyc_status),
  kra_status: toStr(c.kra_status),
  kra_error: toStr(c.kra_error),
  ckyc_error: toStr(c.ckyc_error),
  kra_err_catgery_id:
    c.kra_err_catgery_id == null ? null : toNum(c.kra_err_catgery_id),
  kra_err_data_count:
    c.kra_err_data_count == null ? null : toNum(c.kra_err_data_count),
  pan_name: toStr(c.pan_name),
  // Optional flags → only include if present; else undefined to honor your interface
  pan_valid: c.pan_valid == null ? undefined : toBool(c.pan_valid),
  pan_verified: c.pan_verified == null ? undefined : toBool(c.pan_verified),
  aadhar_verified:
    c.aadhar_verified == null ? undefined : toBool(c.aadhar_verified),
});

// ---------- MAIN MAPPER (aligned to your interfaces) ----------
export const customerAllDetailsApiResponseMapper = (
  data: any
): CustomerAllDetailsApiResponse => ({
  referral_code: toStr(data.referral_code),
  referral_code_valid_till: toStr(data.referral_code_valid_till),
  referral_code_expired: toBool(data.referral_code_expired),
  referral_code_perk: toStr(data.referral_code_perk),
  referral_code_company: toStr(data.referral_code_company),
  industry_name: toStr(data.industry_name),
  organisation_name: toStr(data.organisation_name),
  adhoc_meeting_details: data.adhoc_meeting_details ?? null,
  is_paid: toBool(data.is_paid),
  is_priority: toBool(data.is_priority),
  app_version: toStr(data.app_version),
  is_nda_sent: toBool(data.is_nda_sent),
  nda_sent_count: toNum(data.nda_sent_count),
  customer_status: toStr(data.customer_status),
  fwp_send_date: toStr(data.fwp_send_date),
  data_ready_date: toStr(data.data_ready_date),
  is_data_gathering_started: toBool(data.is_data_gathering_started),
  is_data_collected: toBool(data.is_data_collected),
  total_pendings: toNum(data.total_pendings),
  data_gathering_stage: toNum(data.data_gathering_stage),
  latest_fwp_report_send_count: toNum(data.latest_fwp_report_send_count),

  // notes
  customer_notes: arr(data.customer_notes).map(mapNote),

  cycle: toStr(data.cycle),
  button_visible: toBool(data.button_visible),
  gen_profile: toStr(data.gen_profile),
  gen_last_updated_at: toStr(data.gen_last_updated_at),

  // building phase
  building_phase: mapBuildingPhase(data.building_phase),

  data_ready_visible: toBool(data.data_ready_visible),
  is_payment_visible: toBool(data.is_payment_visible),

  // nested objects
  customer: mapCustomer(data.customer),
  financial_details: mapFinancialDetails(data.financial_details),

  // arrays
  meeting_details: arr(data.meeting_details).map(mapMeeting),
  fwp_reports: arr(data.fwp_reports).map(mapFwpReport),
  member_reports: arr(data.member_reports).map(mapMemberReport),

  // ckyc
  ckyc_validation: mapCkycValidation(data.ckyc_validation),
});
