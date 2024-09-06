import AdminContent from "@/components/timesheet/AdminContent";
import EmployeeContent from "@/components/timesheet/EmployeeContent";
import TimesheetAdminView from "@/components/timesheet/TimesheetAdminView";
import TimesheetEmployeeView from "@/components/timesheet/TimesheetEmployeeView";
import TimesheetView from "@/components/timesheet/TimsheetView";

export const dynamic = "force-dynamic";
const Page = ({
  searchParams,
}: {
  searchParams?: { [key: string]: string | undefined };
}) => {
  return (
    <TimesheetView>
      {{
        isAdmin: (
          <TimesheetAdminView searchParams={searchParams}>
            <AdminContent />
          </TimesheetAdminView>
        ),
        notAdmin: (
          <TimesheetEmployeeView searchParams={searchParams}>
            <EmployeeContent />
          </TimesheetEmployeeView>
        ),
      }}
    </TimesheetView>
  );
};
export default Page;
