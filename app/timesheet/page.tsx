import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import TimesheetView from "./TimesheetView";

const Page = async ({
  searchParams,
}: {
  searchParams?: { [key: string]: string | undefined };
}) => {
  return (
    <MaxWidthWrapper className="flex flex-col md:flex-row lg:flex-row gap-1.5 py-4 justify-center items-center my-5">
      <TimesheetView searchParams={searchParams} />
    </MaxWidthWrapper>
  );
};
export default Page;
