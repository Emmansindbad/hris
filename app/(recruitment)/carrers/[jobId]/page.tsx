import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import { buttonVariants } from "@/components/ui/button";
import { ApplicationType, Department, Position } from "@prisma/client";
import Link from "next/link";

const JOBS = [
  {
    id: "1",
    title: "Software Engineer",
    department: Department.Development,
    type: [
      ApplicationType.fulltime,
      ApplicationType.parttime,
    ] as ApplicationType[],
    otherInfo:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis architecto quo exercitationem earum necessitatibus dolorum dolorem, eveniet maxime ex velit ipsum repudiandae molestiae iusto impedit consequatur magnam vel fugiat ducimus.",
    createdAt: new Date(),
    description:
      "We are looking for a software engineer to join our team. You will be responsible for building and maintaining our web applications. You will also be responsible for writing clean, maintainable code and ensuring that your code is well tested.",
    about:
      "We are looking for a software engineer to join our team. You will be responsible for building and maintaining our web applications. You will also be responsible for writing clean, maintainable code and ensuring that your code is well tested.",
  },
  {
    id: "2",
    title: "AI Engineer",
    department: Department.Marketing,
    type: [
      ApplicationType.fulltime,
      ApplicationType.parttime,
    ] as ApplicationType[],
    otherInfo:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis architecto quo exercitationem earum necessitatibus dolorum dolorem, eveniet maxime ex velit ipsum repudiandae molestiae iusto impedit consequatur magnam vel fugiat ducimus.",
    createdAt: new Date(),
    description:
      "We are looking for a software engineer to join our team. You will be responsible for building and maintaining our web applications. You will also be responsible for writing clean, maintainable code and ensuring that your code is well tested.",
    about:
      "We are looking for a software engineer to join our team. You will be responsible for building and maintaining our web applications. You will also be responsible for writing clean, maintainable code and ensuring that your code is well tested.",
  },
];
const Page = ({ params }: { params: { jobId: string } }) => {
  const { jobId } = params;
  const job = JOBS.find((job) => job.id === jobId) as Position;
  if (!job) {
    return <div>Job not found</div>;
  }
  return (
    <MaxWidthWrapper className="flex flex-col gap-8">
      {job.about && (
        <div className="flex flex-col gap-4">
          <h1 className="text-3xl">About The Job</h1>
          {job.about}
        </div>
      )}

      {job.description && (
        <div className="flex flex-col gap-4">
          <h1 className="text-3xl">Job Description</h1>
          {job.about}
        </div>
      )}
      {job.requirements && (
        <div className="flex flex-col gap-4">
          <ul>
            {job.requirements.map((requirement, idx) => (
              <li key={idx} className="flex flex-col gap-2">
                {requirement}
              </li>
            ))}
          </ul>
        </div>
      )}
      {job.niceToHave && (
        <div className="flex flex-col gap-4">
          <ul>
            {job.niceToHave.map((nth, idx) => (
              <li key={idx} className="flex flex-col gap-2">
                {nth}
              </li>
            ))}
          </ul>
        </div>
      )}

      {job.skills && (
        <div className="flex flex-col gap-4">
          <ul>
            {job.skills.map((skill, idx) => (
              <li key={idx} className="flex flex-col gap-2">
                {skill}
              </li>
            ))}
          </ul>
        </div>
      )}
      {job.otherInfo && (
        <div className="flex flex-col gap-4">
          <h1 className="text-3xl">Other Information</h1>
          {job.otherInfo}
        </div>
      )}
      <div className="flex flex-row justify-end pb-0">
        <Link
          href={`/carrers/personal?job=${job.id}`}
          className={buttonVariants({
            className: "bg-blue-600 w-48 text-lg",
          })}
        >
          Apply
        </Link>
      </div>
    </MaxWidthWrapper>
  );
};
export default Page;
