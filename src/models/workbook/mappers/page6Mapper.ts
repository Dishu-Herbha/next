import { WorkbookPage6 } from "../model/page6";

// ---------- tiny helpers ----------
const s = (v: unknown, fb = ""): string => {
  if (typeof v === "string") return v;
  if (v == null) return fb;
  return String(v);
};

const a = <T>(v: unknown): T[] => {
  if (Array.isArray(v)) return v as T[];
  return [];
};

const mapArr = <T, R>(arrLike: unknown, mapper: (x: any) => R): R[] => {
  const list = a<T>(arrLike);
  return list.map(mapper);
};

// ---------- row mappers ----------
const mapActionPlanRow = (item: any) => ({
  particular: s(item?.particular),
  amount: s(item?.amount),
});

const mapTermOrHealthRow = (item: any) => ({
  img_url: s(item?.img_url),
  insurer: s(item?.insurer),
  plan: s(item?.plan),
  pros: a<string>(item?.pros),
  cons: a<string>(item?.cons),
});

const mapDebtOrHybridMFRow = (item: any) => ({
  img_url: s(item?.img_url),
  category: s(item?.category),
  fund_name: s(item?.fund_name),
  investment_horizon: s(item?.investment_horizon),
  strengths: a<string>(item?.strengths),
  weakness: a<string>(item?.weakness),
});

const mapEquityOrNpsRow = (item: any) => ({
  category: s(item?.category),
  fund_scheme: s(item?.fund_scheme),
  img_url: s(item?.img_url),
  one_finance_score: item?.one_finance_score, // keep as-is
  strengths: a<string>(item?.strengths),
  weakness: a<string>(item?.weakness),
  id: item?.id, // keep as-is
});

const mapCreditCardRow = (item: any) => ({
  img_url: s(item?.img_url),
  card_name: s(item?.card_name),
  card_type: s(item?.card_type),
  annual_fee: s(item?.annual_fee),
  eligibility: s(item?.eligibility),
  best_suited_for: s(item?.best_suited_for),
  best_reward_points_conversion_rate: s(
    item?.best_reward_points_conversion_rate
  ),
  strengths: a<string>(item?.strengths),
  weakness: a<string>(item?.weakness),
});

const mapHousingLenderRow = (item: any) => ({
  lender_name: s(item?.lender_name),
  best_for: s(item?.best_for),
  img_url: s(item?.img_url),
  interest_rate: s(item?.interest_rate),
  processing_fees: s(item?.processing_fees),
  grievance_redressal_process: s(item?.grievance_redressal_process),
  strengths: a<string>(item?.strengths),
  weakness: a<string>(item?.weakness),
});

// ---------- main mapper ----------
export function mapToWorkbookPage6(data: any): WorkbookPage6 {
  const src = data ?? {};
  const next3 = src?.next_Three_Months_Action_Plan ?? {};
  const featured = src?.featured_List ?? {};

  return {
    data: {
      next_Three_Months_Action_Plan: {
        table: mapArr(next3?.table, mapActionPlanRow),
        comments: {
          expense_and_Liability_Management: a<string>(
            next3?.comments?.expense_and_Liability_Management
          ),
          asset_Allocation: a<string>(next3?.comments?.asset_Allocation),
          emergency_Planning: a<string>(next3?.comments?.emergency_Planning),
        },
        one_month_surplus: next3?.one_month_surplus ?? 0,
      },

      featured_List: {
        term_insurance: {
          table: mapArr(featured?.term_insurance?.table, mapTermOrHealthRow),
        },
        health_insurance: {
          table: mapArr(featured?.health_insurance?.table, mapTermOrHealthRow),
        },
        equity_mutual_funds: {
          table: mapArr(featured?.equity_mutual_funds?.table, (item) => ({
            category: s(item?.category),
            fund_scheme: s(item?.fund_scheme),
            img_url: s(item?.img_url),
            one_finance_score: item?.one_finance_score,
            strengths: a<string>(item?.strengths),
            weakness: a<string>(item?.weakness),
            id: item?.id,
          })),
        },
        debt_mutual_funds: {
          table: mapArr(
            featured?.debt_mutual_funds?.table,
            mapDebtOrHybridMFRow
          ),
        },
        hybrid_mutual_funds: {
          table: mapArr(
            featured?.hybrid_mutual_funds?.table,
            mapDebtOrHybridMFRow
          ),
        },
        nps_scheme_e: {
          table: mapArr(featured?.nps_scheme_e?.table, mapEquityOrNpsRow),
        },
        nps_scheme_c: {
          table: mapArr(featured?.nps_scheme_c?.table, mapEquityOrNpsRow),
        },
        nps_scheme_g: {
          table: mapArr(featured?.nps_scheme_g?.table, mapEquityOrNpsRow),
        },
        credit_cards: {
          table: mapArr(featured?.credit_cards?.table, mapCreditCardRow),
        },
        housing_lenders: mapArr(featured?.housing_lenders, mapHousingLenderRow),
      },

      fwp_date: s(src?.fwp_date),
    },
  };
}
