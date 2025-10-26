import { getPayrolls } from "@/app/(default)/payroll/actions";
import { PayRoll } from "@prisma/client";
import { useQuery } from "@tanstack/react-query";
const usePayrolls = ({ initialData }: { initialData: PayRoll[] }) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["payrolls"],
    queryFn: async () => getPayrolls() as Promise<PayRoll[]>,
    refetchInterval: false,
    initialData,
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
    gcTime: 10 * 60 * 1000, // Keep in cache for 10 minutes
  });
  return { data, isLoading, isError };
};

export { usePayrolls };
