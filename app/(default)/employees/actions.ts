"use server";

import { db } from "@/db";

const getAllEmployees = async () => {
  try {
    const res = await db.employee.findMany({
      include: {
        EmployeeInfo: true,
      },
    });
    return res;
  } catch (error) {
    console.log("Database not connected, returning empty array");
    return [];
  }
};

export { getAllEmployees };
