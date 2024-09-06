import { getAllEmployees } from "@/app/employees/actions";
import {
  getEmployees as getEmployeesWithInfo,
  getEmployee,
} from "@/app/payroll/actions";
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
    refetchInterval: 1000,
    initialData: initialData,
    gcTime: 0,
    staleTime: 0,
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
    refetchInterval: 1000,
    initialData: initialData,
    gcTime: 0,
    staleTime: 0,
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
    queryKey: ["employee"],
    queryFn: async () =>
      getEmployee({ employeeId: employeeId }) as Promise<EmployeeWithInfo>,
    refetchInterval: 1000,
    initialData: initialData,
    gcTime: 0,
    staleTime: 0,
  });
  return { data, isLoading, isError };
};

export { useEmployeesWithInfo, useEmployee, useAllEmployees };
