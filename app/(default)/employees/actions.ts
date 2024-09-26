"use server";

import { db } from "@/db";

const getAllEmployees = async () => {
  const res = await db.employee.findMany({
    include: {
      EmployeeInfo: true,
    },
  });
  return res;
};

export { getAllEmployees };
