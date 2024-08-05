"use server";

import { db } from "@/db";

const getAllEmployees = async () => {
  const res = await db.employeeInfo.findMany({
    include: {
      employee: true,
    },
  });
  return res;
};

export { getAllEmployees };
