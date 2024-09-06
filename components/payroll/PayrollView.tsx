"use client";
import CustomError from "../CustomError";
import { ReactNode } from "react";
import { useAuthStore } from "@/store/AuthStore";

const PayrollView = ({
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
  return <>{user.isAdmin ? children.isAdmin : children.notAdmin}</>;
};

export default PayrollView;
