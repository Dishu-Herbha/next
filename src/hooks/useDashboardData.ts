import {
  fetchAllDetails,
  fetchCreditScore,
  fetchFinancialAnalysis,
  fetchFWP,
  fetchPolicyEvaluation,
  fetchSummaryRecommendation,
  fetchSurrenderImpact,
  fetchWorkbookPage1,
  fetchWorkbookPage2,
  fetchWorkbookPage3,
  fetchWorkbookPage5,
  fetchWorkbookPage6,
  fetchCommissionLoss,
} from "@/queries/dashboardQueries";
import { useQuery } from "@tanstack/react-query";

type UseDashboardDataProps = {
  userCode: string;
  customerCode: string;
};

export const useDashboardData = ({
  userCode,
  customerCode,
}: UseDashboardDataProps) => {
  const workbookPage1 = useQuery({
    queryKey: ["workbookPage1", customerCode],
    queryFn: () => fetchWorkbookPage1(customerCode),
  });

  const workbookPage2 = useQuery({
    queryKey: ["workbookPage2", customerCode],
    queryFn: () => fetchWorkbookPage2(customerCode),
  });

  const workbookPage3 = useQuery({
    queryKey: ["workbookPage3", customerCode],
    queryFn: () => fetchWorkbookPage3(customerCode),
  });
  const workbookPage6 = useQuery({
    queryKey: ["workbookPage6", customerCode],
    queryFn: () => fetchWorkbookPage6(customerCode),
  });

  const allDetails = useQuery({
    queryKey: ["allDetails", userCode, customerCode],
    queryFn: () => fetchAllDetails(userCode, customerCode),
  });

  const fwp = useQuery({
    queryKey: ["fwp", customerCode],
    queryFn: () => fetchFWP(customerCode),
  });

  const workbookPage5 = useQuery({
    queryKey: ["workbookPage5", customerCode],
    queryFn: () => fetchWorkbookPage5(customerCode),
  });

  const summaryRecommendation = useQuery({
    queryKey: ["summaryRecommendation", customerCode],
    queryFn: () => fetchSummaryRecommendation(customerCode),
  });

  const policyEvaluation = useQuery({
    queryKey: ["policyEvaluation", customerCode],
    queryFn: () => fetchPolicyEvaluation(customerCode),
  });

  const surrenderImpact = useQuery({
    queryKey: ["surrenderImpact", customerCode],
    queryFn: () => fetchSurrenderImpact(customerCode),
  });
  const creditScore = useQuery({
    queryKey: ["creaditScore", customerCode],
    queryFn: () => fetchCreditScore(customerCode),
  });

  const financialAnalysis = useQuery({
    queryKey: ["financialAnalysis", customerCode],
    queryFn: () => fetchFinancialAnalysis(customerCode),
  });
  const commissionLoss = useQuery({
    queryKey: ["commissionLoss", customerCode],
    queryFn: () => fetchCommissionLoss(customerCode),
  });

  return {
    workbookPage1,
    workbookPage2,
    workbookPage3,
    workbookPage6,
    allDetails,
    fwp,
    workbookPage5,
    summaryRecommendation,
    policyEvaluation,
    surrenderImpact,
    creditScore,
    financialAnalysis,
    commissionLoss,
  };
};
