"use client";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import Image from "next/image";
import { useAuthStore } from "@/store/AuthStore";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useRouter } from "next/navigation";

const Navbar = () => {
  const { user, login, logout } = useAuthStore();
  const router = useRouter();

  if (!user) {
    return (
      <nav className="sticky z-[100] h-14 inset-x-0 top-0 w-full border-b border-gray-200 backdrop-blur-lg transition-all print:hidden">
        <div className="flex h-14 items-center justify-center border-b border-zinc-200 flex-row w-full px-8">
          <div className="flex flex-row gap-4 mr-auto">
            <Link href="/" className="flex z-40 font-semibold text-2xl">
              <Image src="/logo.png" alt="logo" width={200} height={200} />
            </Link>
          </div>
          <div className="h-full flex items-center">
            <Link
              href="/"
              className={buttonVariants({
                className: "text-lg font-semibold",
                variant: "ghost",
              })}
            >
              Home
            </Link>
            <Link
              href="/carrers/personal"
              className={buttonVariants({
                className: "text-lg font-semibold",
                variant: "ghost",
              })}
            >
              Carrers
            </Link>
            <Popover>
              <PopoverTrigger
                className={buttonVariants({
                  className: "text-lg font-semibold",
                  variant: "default",
                })}
              >
                Login
              </PopoverTrigger>
              <PopoverContent className="flex flex-col gap-2">
                <Button
                  onClick={() => {
                    login({
                      email: "admin@test.com",
                      isAdmin: true,
                      id: "1",
                      name: "Admin",
                    });
                    router.push("/");
                  }}
                >
                  As Admin
                </Button>
                <Button
                  onClick={() => {
                    login({
                      email: "emploee@test.com",
                      isAdmin: false,
                      id: "2",
                      name: "Employee",
                    });
                    router.push("/");
                  }}
                >
                  As Employee
                </Button>
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="sticky z-[100] h-14 inset-x-0 top-0 w-full border-b border-gray-200 backdrop-blur-lg transition-all print:hidden">
      <div className="flex h-14 items-center justify-center border-b border-zinc-200 flex-row w-full px-8">
        <div className="flex flex-row gap-4 mr-auto">
          <Link href="/" className="flex z-40 font-semibold text-2xl">
            <Image src="/logo.png" alt="logo" width={200} height={200} />
          </Link>
        </div>
        <div className="h-full flex items-center">
          <Link
            href="/"
            className={buttonVariants({
              className: "text-lg font-semibold",
              variant: "ghost",
            })}
          >
            Home
          </Link>

          {user.isAdmin && (
            <Link
              href="/employees"
              className={buttonVariants({
                className: "text-lg font-semibold",
                variant: "ghost",
              })}
            >
              Employees
            </Link>
          )}
          <Link
            href="/timesheet"
            className={buttonVariants({
              className: "text-lg font-semibold",
              variant: "ghost",
            })}
          >
            Timesheet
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
          {user.isAdmin && (
            <Link
              href="/recruitment"
              className={buttonVariants({
                className: "text-lg font-semibold",
                variant: "ghost",
              })}
            >
              Recruitment & Onboarding
            </Link>
          )}
          <Link
            href="/compliance"
            className={buttonVariants({
              className: "text-lg font-semibold",
              variant: "ghost",
            })}
          >
            Compliance & Reporting
          </Link>
          {user.isAdmin && (
            <Link
              href="/projects"
              className={buttonVariants({
                className: "text-lg font-semibold",
                variant: "ghost",
              })}
            >
              Projects
            </Link>
          )}
          <Link
            href="/"
            onClick={() => {
              logout();
            }}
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
