import { useQuery } from "@tanstack/react-query";
import {
  getEmpRecords,
  getRecords,
  getRecordsByEmployee,
  getRecordsEmployeeGroupByDate,
} from "@/app/timesheet/actions";
import { EmployeeRecord, GroupByEmployee } from "@/models/Timesheet";

const useRecords = ({ initialData }: { initialData: GroupByEmployee[] }) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["records-admin"],
    queryFn: getRecordsByEmployee,
    refetchInterval: 1000,
    initialData,
    gcTime: 0,
    staleTime: 0,
  });
  return { data, isLoading, isError };
};

const useDetailed = ({ initialData }: { initialData: EmployeeRecord[] }) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["detailed-admin"],
    queryFn: async () => getRecords() as Promise<EmployeeRecord[]>,
    refetchInterval: 1000,
    initialData,
    gcTime: 0,
    staleTime: 0,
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
    queryKey: ["records-emp"],
    queryFn: async () =>
      getRecordsEmployeeGroupByDate({ employeeId: employeeId }) as Promise<
        GroupByEmployee[]
      >,
    refetchInterval: 1000,
    initialData,
    gcTime: 0,
    staleTime: 0,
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
    queryKey: ["detailed-emp"],
    queryFn: async () =>
      getEmpRecords({ employeeId: employeeId }) as Promise<EmployeeRecord[]>,
    refetchInterval: 1000,
    initialData,
    gcTime: 0,
    staleTime: 0,
  });
  return { data, isLoading, isError };
};

export { useRecords, useDetailed, useRecordsByEmployee, useDetailedByEmployee };
