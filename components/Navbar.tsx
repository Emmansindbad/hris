import Link from "next/link";
import { buttonVariants } from "./ui/button";
import Image from "next/image";

const Navbar = () => {
  return (
    <nav className="sticky z-[100] h-14 inset-x-0 top-0 w-full border-b border-gray-200 backdrop-blur-lg transition-all">
      <div className="flex h-14 items-center justify-center border-b border-zinc-200 flex-row w-full px-8">
        <div className="flex flex-row gap-4">
          <Link href="/" className="flex z-40 font-semibold text-2xl">
            <Image src="/logo.png" alt="logo" width={200} height={200} />
          </Link>
        </div>
        <div className="h-full flex items-center">
          <Link
            href="/home"
            className={buttonVariants({
              className: "text-lg font-semibold",
              variant: "ghost",
            })}
          >
            Home
          </Link>

          <Link
            href="/employees"
            className={buttonVariants({
              className: "text-lg font-semibold",
              variant: "ghost",
            })}
          >
            Employees
          </Link>

          <Link
            href="/schedule"
            className={buttonVariants({
              className: "text-lg font-semibold",
              variant: "ghost",
            })}
          >
            Schedule
          </Link>
          <Link
            href="/attendance"
            className={buttonVariants({
              className: "text-lg font-semibold",
              variant: "ghost",
            })}
          >
            Timesheet & Attendance
          </Link>
          <Link
            href="/payroll"
            className={buttonVariants({
              className: "text-lg font-semibold",
              variant: "ghost",
            })}
          >
            Payroll Management
          </Link>
          <Link
            href="/recruitment"
            className={buttonVariants({
              className: "text-lg font-semibold",
              variant: "ghost",
            })}
          >
            Recruitment & Onboarding
          </Link>
          <Link
            href="/compliance"
            className={buttonVariants({
              className: "text-lg font-semibold",
              variant: "ghost",
            })}
          >
            Compliance & Reporting
          </Link>
          <Link
            href="/"
            className={buttonVariants({
              className: "text-lg",
              variant: "default",
            })}
          >
            Logout
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
