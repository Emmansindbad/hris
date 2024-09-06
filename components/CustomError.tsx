"use client";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";

const CustomError = () => {
  return (
    <MaxWidthWrapper className="">
      <div className="flex flex-col justify-center items-center text-5xl min-h-[calc(100vh-3.5rem-1px)] font-semibold text-center">
        You Have to Login With Your Organization Account to Access This Page
      </div>
    </MaxWidthWrapper>
  );
};
export default CustomError;
