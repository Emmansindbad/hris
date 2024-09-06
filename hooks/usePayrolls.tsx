import { getPayrolls } from "@/app/payroll/actions";
import { PayRoll } from "@prisma/client";
import { useQuery } from "@tanstack/react-query";
const usePayrolls = ({ initialData }: { initialData: PayRoll[] }) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["payrolls"],
    queryFn: async () => getPayrolls() as Promise<PayRoll[]>,
    refetchInterval: 1000,
    initialData,
    gcTime: 0,
    staleTime: 0,
  });
  return { data, isLoading, isError };
};

export { usePayrolls };
