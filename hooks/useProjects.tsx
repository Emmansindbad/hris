import { useQuery } from "@tanstack/react-query";
import { getProjects } from "@/app/timesheet/actions";
import { Project } from "@prisma/client";

const useProjects = ({ initialData }: { initialData: Project[] }) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["projects"],
    queryFn: async () => getProjects() as Promise<Project[]>,
    refetchInterval: 1000,
    initialData,
    gcTime: 0,
    staleTime: 0,
  });
  return { data, isLoading, isError };
};

export { useProjects };
