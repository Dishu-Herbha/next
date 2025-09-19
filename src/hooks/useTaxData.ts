import { fetchFWP, fetchAllDetails } from "@/queries/dashboardQueries";
import { useQuery } from "@tanstack/react-query";

type UseTaxDataProps = {
  userCode: string;
  customerCode: string;
};

export const useTaxData = ({ userCode, customerCode }: UseTaxDataProps) => {
  const fwp = useQuery({
    queryKey: ["fwp", customerCode],
    queryFn: () => fetchFWP(customerCode),
  });

  const allDetails = useQuery({
    queryKey: ["allDetails", userCode, customerCode],
    queryFn: () => fetchAllDetails(userCode, customerCode),
  });

  return {
    fwp,
    allDetails,
  };
};
