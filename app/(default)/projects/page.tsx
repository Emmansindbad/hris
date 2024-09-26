import { Project } from "@prisma/client";
import { getAllProjects } from "./actions";
import ProjectTable from "./ProjectTable";
import { Suspense } from "react";
import { Loader2 } from "lucide-react";

export const dynamic = "force-dynamic";

const Page = async () => {
  const projects = (await getAllProjects()) as Project[];
  return (
    <Suspense
      fallback={
        <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
          <Loader2 className="w-10 h-10 text-black/80 animate-spin" />
          <p className="text-black/80 text-2xl">Loading Data...</p>
        </div>
      }
    >
      <ProjectTable projects={projects} />
    </Suspense>
  );
};
export default Page;
