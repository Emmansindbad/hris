import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { Check, ChevronsUpDown } from "lucide-react";
const SalaryReport = () => {
  return (
    <MaxWidthWrapper className="my-4">
      <div className="flex justify-center items-center gap-8">
        <h2 className="text-3xl">Month: 8</h2>
        <h2 className="text-3xl">Year: 2024</h2>
      </div>
      <div className="flex flex-col md:flex-row lg:flex-row gap-1.5 justify-center items-start my-6">
        <div className="relative flex flex-col gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                className="w-full justify-between"
              >
                All Employees
                <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem
                key={"all"}
                className={cn(
                  "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
                  {
                    // "bg-zinc-100": !selectedEmployee,
                  },
                )}
                // onClick={() => {
                //   setSelectedEmployee(null);
                // }}
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    // !selectedEmployee ? "opacity-100" : "opacity-0",
                  )}
                />
                All Employees
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="relative flex flex-col gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                className="w-full justify-between"
              >
                Current Month
                <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem
                key={"all"}
                className={cn(
                  "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
                  {
                    // "bg-zinc-100": !selectedEmployee,
                  },
                )}
                // onClick={() => {
                //   setSelectedEmployee(null);
                // }}
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    // !selectedEmployee ? "opacity-100" : "opacity-0",
                  )}
                />
                Current Month
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="relative flex flex-col gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                className="w-full justify-between"
              >
                Current Year
                <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem
                key={"all"}
                className={cn(
                  "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
                  {
                    // "bg-zinc-100": !selectedEmployee,
                  },
                )}
                // onClick={() => {
                //   setSelectedEmployee(null);
                // }}
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    // !selectedEmployee ? "opacity-100" : "opacity-0",
                  )}
                />
                Current Year
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <Table className="font-semibold w-full">
        <TableHeader>
          <TableRow className="font-semibold">
            <TableHead className="">Name</TableHead>
            <TableHead className="">Basic Pay</TableHead>
            <TableHead className="">Salary</TableHead>
            <TableHead className="">Deduction</TableHead>
            <TableHead className="">Net Pay</TableHead>
            <TableHead className="">View Details</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className="">Al Muallim, Jaafar</TableCell>
            <TableCell className="">3$ / hr</TableCell>
            <TableCell className="">400 SAR</TableCell>
            <TableCell className="">0 SAR</TableCell>
            <TableCell className="">400 SAR</TableCell>
            <TableCell className="">
              <Button>Receipt</Button>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </MaxWidthWrapper>
  );
};

export default SalaryReport;
