import Error from "./error";
import React from "react";
import TimesheetAdminView from "./TimesheetAdminView";
import TimesheetEmployeeView from "./TimesheetEmployeeView";

const TimesheetView = () => {
  const user = { isAdmin: false };
  console.log(user);
  if (!user) {
    return <Error />;
  }
  return (
    <div className="flex flex-col md:flex-row lg:flex-row gap-1.5 py-4 justify-center items-center my-5">
      {user.isAdmin && <TimesheetAdminView />}
      {!user.isAdmin && <TimesheetEmployeeView />}
    </div>
  );
};

export default TimesheetView;
