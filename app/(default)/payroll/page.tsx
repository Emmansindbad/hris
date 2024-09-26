import PayrollAdminView from "@/components/payroll/PayrollAdminView";
import PayrollContent from "@/components/payroll/PayrollContent";
import PayrollEmployeeView from "@/components/payroll/PayrollEmployeeView";
import PayrollView from "@/components/payroll/PayrollView";

export const dynamic = "force-dynamic";

const Page = async ({
  searchParams,
}: {
  searchParams?: { [key: string]: string | undefined };
}) => {
  return (
    <PayrollView>
      {{
        isAdmin: (
          <PayrollAdminView searchParams={searchParams}>
            <PayrollContent />
          </PayrollAdminView>
        ),
        notAdmin: <PayrollEmployeeView />,
      }}
    </PayrollView>
  );
};

export default Page;
