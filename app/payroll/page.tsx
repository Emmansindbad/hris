"use client";

import { useAuthStore } from "@/store/AuthStore";
import Error from "./error";
import PayrollEmployeeView from "./PayrollEmployeeView";
import PayrollAdminView from "./PayrollAdminView";

const Page = () => {
  const user = useAuthStore((state) => state.user);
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

export default Page;
