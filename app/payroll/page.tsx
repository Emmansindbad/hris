import { Suspense } from "react";
import PayrollView from "./PayrollView";

const Page = async () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PayrollView />
    </Suspense>
  );
};

export default Page;
