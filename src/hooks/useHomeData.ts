import {
  fetchAllDetails,
  fetchCreditScore,
  fetchFinancialAnalysis,
  fetchWorkbookPage1,
  fetchWorkbookPage2,
  fetchWorkbookPage6,
} from "@/queries/dashboardQueries";
import { useQuery } from "@tanstack/react-query";

type UseHomeDataProps = {
  userCode: string;
  customerCode: string;
};

export const useHomeData = ({ userCode, customerCode }: UseHomeDataProps) => {
  const workbookPage1 = useQuery({
    queryKey: ["workbookPage1", customerCode],
    queryFn: () => fetchWorkbookPage1(customerCode),
  });

  const workbookPage2 = useQuery({
    queryKey: ["workbookPage2", customerCode],
    queryFn: () => fetchWorkbookPage2(customerCode),
  });

  const workbookPage6 = useQuery({
    queryKey: ["workbookPage6", customerCode],
    queryFn: () => fetchWorkbookPage6(customerCode),
  });

  const allDetails = useQuery({
    queryKey: ["allDetails", userCode, customerCode],
    queryFn: () => fetchAllDetails(userCode, customerCode),
  });

  const creditScore = useQuery({
    queryKey: ["creaditScore", customerCode],
    queryFn: () => fetchCreditScore(customerCode),
  });

  const financialAnalysis = useQuery({
    queryKey: ["financialAnalysis", customerCode],
    queryFn: () => fetchFinancialAnalysis(customerCode),
  });

  return {
    workbookPage1,
    workbookPage2,
    workbookPage6,
    allDetails,
    creditScore,
    financialAnalysis,
  };
};
