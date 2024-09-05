import { Project } from "@prisma/client";
import { getAllProjects } from "./actions";
import ProjectTable from "./ProjectTable";
import { Suspense } from "react";

const Page = async () => {
  const projects = (await getAllProjects()) as Project[];

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ProjectTable projects={projects} />
    </Suspense>
  );
};
export default Page;
