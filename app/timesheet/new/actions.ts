"use server";

import { db } from "@/db";
import { z } from "zod";
import RecordSchema from "./record";

export const addRecord = async ({
  record,
}: {
  record: z.infer<typeof RecordSchema>;
}) => {
  const res = db.timeRecord.create({
    data: {
      employeeId: record.employeeId,
      project: record.project,
      activity: record.activity,
      hours: record.hours + record.minutes! / 60,
      date: record.date!,
      details: record.details!,
    },
  });
  return res;
};
