import { useQuery } from "@tanstack/react-query";
import { getProjects } from "@/app/(default)/timesheet/actions";
import { Project } from "@prisma/client";

const useProjects = ({ initialData }: { initialData: Project[] }) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["projects"],
    queryFn: async () => getProjects() as Promise<Project[]>,
    refetchInterval: false,
    initialData,
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
    gcTime: 10 * 60 * 1000, // Keep in cache for 10 minutes
  });
  return { data, isLoading, isError };
};

export { useProjects };
