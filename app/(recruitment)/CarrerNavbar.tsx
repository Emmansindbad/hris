import Link from "next/link";
import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";

const CarrerNavbar = () => {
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
            href="/carrers"
            className={buttonVariants({
              className: "text-lg font-semibold",
              variant: "ghost",
            })}
          >
            Home
          </Link>
          <Link
            href="/carrers"
            className={buttonVariants({
              className: "text-lg font-semibold",
              variant: "ghost",
            })}
          >
            Carrers
          </Link>
        </div>
      </div>
    </nav>
  );
};
export default CarrerNavbar;
