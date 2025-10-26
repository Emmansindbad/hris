import { useQuery } from "@tanstack/react-query";
import {
  getEmpRecords,
  getRecords,
  getRecordsByEmployee,
  getRecordsEmployeeGroupByDate,
} from "@/app/(default)/timesheet/actions";
import { EmployeeRecord, GroupByEmployee } from "@/models/Timesheet";

const useRecords = ({ initialData }: { initialData: GroupByEmployee[] }) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["records-admin"],
    queryFn: getRecordsByEmployee,
    refetchInterval: false,
    initialData,
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
    gcTime: 10 * 60 * 1000, // Keep in cache for 10 minutes
  });
  return { data, isLoading, isError };
};

const useDetailed = ({ initialData }: { initialData: EmployeeRecord[] }) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["detailed-admin"],
    queryFn: async () => getRecords() as Promise<EmployeeRecord[]>,
    refetchInterval: false,
    initialData,
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
    gcTime: 10 * 60 * 1000, // Keep in cache for 10 minutes
  });
  return { data, isLoading, isError };
};

const useRecordsByEmployee = ({
  employeeId,
  initialData,
}: {
  employeeId: string;
  initialData: GroupByEmployee[];
}) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["records-emp", employeeId],
    queryFn: async () =>
      getRecordsEmployeeGroupByDate({ employeeId: employeeId }) as Promise<
        GroupByEmployee[]
      >,
    refetchInterval: false,
    initialData,
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
    gcTime: 10 * 60 * 1000, // Keep in cache for 10 minutes
  });
  return { data, isLoading, isError };
};

const useDetailedByEmployee = ({
  employeeId,
  initialData,
}: {
  employeeId: string;
  initialData: EmployeeRecord[];
}) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["detailed-emp", employeeId],
    queryFn: async () =>
      getEmpRecords({ employeeId: employeeId }) as Promise<EmployeeRecord[]>,
    refetchInterval: false,
    initialData,
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
    gcTime: 10 * 60 * 1000, // Keep in cache for 10 minutes
  });
  return { data, isLoading, isError };
};

export { useRecords, useDetailed, useRecordsByEmployee, useDetailedByEmployee };
