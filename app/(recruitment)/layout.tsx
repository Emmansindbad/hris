import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import "../globals.css";
import Provider from "@/components/Provider";
import Steps from "@/components/Steps";
import { Toaster } from "@/components/ui/toaster";
import { Poppins } from "next/font/google";
import CarrerNavbar from "./CarrerNavbar";

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poppins",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={poppins.className}>
        <CarrerNavbar />
        <Provider>
          <main className="flex grainy-light flex-col min-h-[calc(100vh-3.5rem-1px)]">
            {children}
          </main>
        </Provider>
        <Toaster />
      </body>
    </html>
  );
}
