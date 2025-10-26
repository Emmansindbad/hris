import { useQuery } from "@tanstack/react-query";
import {
  getRecordsByProject,
  getRecordsByActivity,
  getRecordsByProjectEmployee,
  getRecordsByActivityEmployee,
} from "@/app/(default)/timesheet/actions";
import { GroupByActivity, GroupByProject } from "@/models/Timesheet";

const useProjectGroups = ({
  initialData,
}: {
  initialData: GroupByProject[];
}) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["projects-groups"],
    queryFn: getRecordsByProject,
    refetchInterval: false,
    initialData,
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
    gcTime: 10 * 60 * 1000, // Keep in cache for 10 minutes
  });
  return { data, isLoading, isError };
};

const useActivityGroups = ({
  initialData,
}: {
  initialData: GroupByActivity[];
}) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["activity-groups"],
    queryFn: async () => getRecordsByActivity() as Promise<GroupByActivity[]>,
    refetchInterval: false,
    initialData,
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
    gcTime: 10 * 60 * 1000, // Keep in cache for 10 minutes
  });
  return { data, isLoading, isError };
};
const useProjectsEmployee = ({
  employeeId,
  initialData,
}: {
  employeeId: string;
  initialData: GroupByProject[];
}) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["projects-employee", employeeId],
    queryFn: async () =>
      getRecordsByProjectEmployee({
        employeeId: employeeId,
      }) as Promise<GroupByProject[]>,
    refetchInterval: false,
    initialData,
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
    gcTime: 10 * 60 * 1000, // Keep in cache for 10 minutes
  });
  return { data, isLoading, isError };
};

const useActivityEmployee = ({
  employeeId,
  initialData,
}: {
  employeeId: string;
  initialData: GroupByActivity[];
}) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["activity-employee", employeeId],
    queryFn: async () =>
      getRecordsByActivityEmployee({
        employeeId: employeeId,
      }) as Promise<GroupByActivity[]>,
    refetchInterval: false,
    initialData,
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
    gcTime: 10 * 60 * 1000, // Keep in cache for 10 minutes
  });
  return { data, isLoading, isError };
};

export {
  useProjectGroups,
  useActivityGroups,
  useProjectsEmployee,
  useActivityEmployee,
};
