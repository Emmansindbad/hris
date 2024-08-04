import MaxWidthWrapper from "@/components/MaxWidthWrapper";

export default function Home() {
  return (
    <MaxWidthWrapper className="">
      <div className="flex flex-col justify-center items-center text-5xl min-h-[calc(100vh-3.5rem-1px)] font-semibold">
        Human Resrouce Management Dashboard
      </div>
    </MaxWidthWrapper>
  );
}
