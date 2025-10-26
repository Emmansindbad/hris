import { getAllEmployees } from "@/app/(default)/employees/actions";
import {
  getEmployees as getEmployeesWithInfo,
  getEmployee,
} from "@/app/(default)/payroll/actions";
import { EmployeeWithInfo } from "@/models/Payroll";
import { useQuery } from "@tanstack/react-query";

const useAllEmployees = ({
  initialData,
}: {
  initialData: EmployeeWithInfo[];
}) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["employees-all"],
    queryFn: getAllEmployees,
    refetchInterval: false,
    initialData: initialData,
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
    gcTime: 10 * 60 * 1000, // Keep in cache for 10 minutes
  });
  return { data, isLoading, isError };
};

const useEmployeesWithInfo = ({
  initialData,
}: {
  initialData: EmployeeWithInfo[];
}) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["employees"],
    queryFn: getEmployeesWithInfo,
    refetchInterval: false,
    initialData: initialData,
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
    gcTime: 10 * 60 * 1000, // Keep in cache for 10 minutes
  });
  return { data, isLoading, isError };
};

const useEmployee = ({
  employeeId,
  initialData,
}: {
  employeeId: string;
  initialData: EmployeeWithInfo;
}) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["employee", employeeId],
    queryFn: async () =>
      getEmployee({ employeeId: employeeId }) as Promise<EmployeeWithInfo>,
    refetchInterval: false,
    initialData: initialData,
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
    gcTime: 10 * 60 * 1000, // Keep in cache for 10 minutes
  });
  return { data, isLoading, isError };
};

export { useEmployeesWithInfo, useEmployee, useAllEmployees };
