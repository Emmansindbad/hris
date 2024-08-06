import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TimeSheetForm from "./TimeSheetForm";
import RecordsViewAdmin from "./RecordsViewAdmin";
import RecordsViewEmployee from "./RecordsViewEmployee";
const Page = () => {
  const admin = true;
  return (
    <MaxWidthWrapper className="flex flex-col md:flex-row lg:flex-row gap-1.5 py-4 justify-center items-center my-5">
      {admin && <RecordsViewAdmin />}
      {!admin && <RecordsViewEmployee />}
    </MaxWidthWrapper>
  );
};
export default Page;
