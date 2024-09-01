import { EmployeeWithInfo, PayRollRecords } from "../models";
import { getEmployees, getPayrolls } from "../actions";
import SalaryReport from "./SalaryReport";

const ReportTab = async () => {
  const employees = (await getEmployees()) as EmployeeWithInfo[];
  const payrolls = (await getPayrolls()) as PayRollRecords[];

  // {
  //    data: payrolls,
  //    isLoading: payrollsLoading,
  //    isError: payrollsError,
  //  } = useQuery({
  //    queryKey: ["all-payrolls-list"],
  //    queryFn: async () => {
  //      return admin
  //        ? (getPayrolls() as Promise<PayRollRecords[]>)
  //        : (getPayrollByEmployee({
  //            employeeId: "clzhawwl70001yjlfiha5y2ph",
  //          }) as Promise<PayRollRecords[]>);
  //    },
  //    refetchInterval: 1000,
  //  });
  //
  //  const {
  //    data: employees,
  //    isLoading: employeesLoading,
  //    isError: employeesError,
  //  } = useQuery({
  //    queryKey: ["employees-list"],
  //    queryFn: async () => {
  //      return admin
  //        ? (getEmployees() as Promise<EmployeeWithInfo[]>)
  //        : (getEmployee({
  //            employeeId: "S0000001",
  //          }) as Promise<EmployeeWithInfo>);
  //    },
  //    refetchInterval: 1000,
  //  });
  return <SalaryReport employees={employees} payrolls={payrolls} />;
};

export default ReportTab;
