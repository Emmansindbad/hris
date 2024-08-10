"use client";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import RecordsViewAdmin from "./RecordsViewAdmin";
import RecordsViewEmployee from "./RecordsViewEmployee";
import { useAuthStore } from "@/store/AuthStore";
import Error from "./error";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Page = () => {
  const user = useAuthStore((state) => state.user);
  console.log(user);
  if (!user) {
    return <Error />;
  }
  return (
    <MaxWidthWrapper className="flex flex-col md:flex-row lg:flex-row gap-1.5 py-4 justify-center items-center my-5">
      {user.isAdmin && <RecordsViewAdmin />}
      {!user.isAdmin && <RecordsViewEmployee />}
    </MaxWidthWrapper>
  );
};
export default Page;
