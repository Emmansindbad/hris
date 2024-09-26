import { notFound } from "next/navigation";

interface PageProps {
  searchParams: {
    [key: string]: string | string[] | undefined;
  };
}

const Page = ({ searchParams }: PageProps) => {
  const { id } = searchParams;

  if (!id || typeof id !== "string") {
    return notFound();
  }
  return (
    <div className="">
      <h1 className="text-4xl">Position</h1>
    </div>
  );
};
export default Page;
