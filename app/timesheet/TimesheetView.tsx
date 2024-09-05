import Error from "./error";
import React from "react";
import TimesheetAdminView from "./TimesheetAdminView";
import TimesheetEmployeeView from "./TimesheetEmployeeView";

const TimesheetView = async ({
  searchParams,
}: {
  searchParams?: { [key: string]: string | undefined };
}) => {
  const user = { isAdmin: false };
  if (!user) {
    return <Error />;
  }
  return (
    <>
      {user.isAdmin && <TimesheetAdminView searchParams={searchParams} />}
      {!user.isAdmin && <TimesheetEmployeeView searchParams={searchParams} />}
    </>
  );
};

export default TimesheetView;
