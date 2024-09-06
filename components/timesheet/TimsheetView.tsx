"use client";
import CustomError from "@/components/CustomError";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import { useAuthStore } from "@/store/AuthStore";
import { ReactNode } from "react";

const TimesheetView = ({
  children,
}: {
  children: {
    isAdmin: ReactNode;
    notAdmin: ReactNode;
  };
}) => {
  const user = useAuthStore((state) => state.user);

  if (!user) {
    return <CustomError />;
  }
  return (
    <MaxWidthWrapper className="flex flex-col md:flex-row lg:flex-row gap-1.5 py-4 justify-center items-center my-5">
      {user.isAdmin ? children.isAdmin : children.notAdmin}
    </MaxWidthWrapper>
  );
};
export default TimesheetView;
