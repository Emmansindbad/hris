import { useQuery } from "@tanstack/react-query";
import {
  getRecordsByProject,
  getRecordsByActivity,
  getRecordsByProjectEmployee,
  getRecordsByActivityEmployee,
} from "@/app/timesheet/actions";
import { GroupByActivity, GroupByProject } from "@/models/Timesheet";

const useProjectGroups = ({
  initialData,
}: {
  initialData: GroupByProject[];
}) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["projects-groups"],
    queryFn: getRecordsByProject,
    refetchInterval: 1000,
    initialData,
    gcTime: 0,
    staleTime: 0,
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
    refetchInterval: 1000,
    initialData,

    gcTime: 0,
    staleTime: 0,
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
    queryKey: ["projects-employee"],
    queryFn: async () =>
      getRecordsByProjectEmployee({
        employeeId: employeeId,
      }) as Promise<GroupByProject[]>,

    refetchInterval: 1000,
    initialData,
    gcTime: 0,
    staleTime: 0,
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
    queryKey: ["activity-employee"],
    queryFn: async () =>
      getRecordsByActivityEmployee({
        employeeId: employeeId,
      }) as Promise<GroupByActivity[]>,
    refetchInterval: 1000,
    initialData,
    gcTime: 0,
    staleTime: 0,
  });
  return { data, isLoading, isError };
};

export {
  useProjectGroups,
  useActivityGroups,
  useProjectsEmployee,
  useActivityEmployee,
};
