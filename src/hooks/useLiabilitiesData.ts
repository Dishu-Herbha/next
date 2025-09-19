import {
  fetchWorkbookPage2,
  fetchWorkbookPage3,
  fetchAllDetails,
} from "@/queries/dashboardQueries";
import { useQuery } from "@tanstack/react-query";

type UseLiabilitiesDataProps = {
  userCode: string;
  customerCode: string;
};

export const useLiabilitiesData = ({
  userCode,
  customerCode,
}: UseLiabilitiesDataProps) => {
  const workbookPage2 = useQuery({
    queryKey: ["workbookPage2", customerCode],
    queryFn: () => fetchWorkbookPage2(customerCode),
  });

  const workbookPage3 = useQuery({
    queryKey: ["workbookPage3", customerCode],
    queryFn: () => fetchWorkbookPage3(customerCode),
  });

  const allDetails = useQuery({
    queryKey: ["allDetails", userCode, customerCode],
    queryFn: () => fetchAllDetails(userCode, customerCode),
  });

  return {
    workbookPage2,
    workbookPage3,
    allDetails,
  };
};
