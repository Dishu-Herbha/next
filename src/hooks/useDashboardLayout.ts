import { fetchWorkbookPage1 } from "@/queries/dashboardQueries";
import { useQuery } from "@tanstack/react-query";

type UseDashboardLayoutProps = {
  customerCode: string;
};

export const useDashboardLayout = ({
  customerCode,
}: UseDashboardLayoutProps) => {
  const workbookPage1 = useQuery({
    queryKey: ["workbookPage1", customerCode],
    queryFn: () => fetchWorkbookPage1(customerCode),
  });

  return {
    workbookPage1,
  };
};
