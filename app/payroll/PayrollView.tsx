import Error from "./error";
import React from "react";
import PayrollEmployeeView from "./PayrollEmployeeView";
import PayrollAdminView from "./PayrollAdminView";

const PayrollView = () => {
  const user = { isAdmin: false };
  if (!user) {
    return <Error />;
  }
  return (
    <div className="flex flex-col md:flex-row lg:flex-row gap-1.5 py-4 justify-center items-center my-5">
      {user.isAdmin && <PayrollAdminView />}
      {!user.isAdmin && <PayrollEmployeeView />}
    </div>
  );
};

export default PayrollView;
