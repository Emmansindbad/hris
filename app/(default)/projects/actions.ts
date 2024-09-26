"use server";

import { db } from "@/db";
import { Project, ProjectStatus } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { ProjectSchema } from "./project";
import { z } from "zod";

export const createProject = async (data: z.infer<typeof ProjectSchema>) => {
  const res = await db.project.create({
    data: {
      name: data.name,
      startDate: data.startDate,
      status: data.status,
      description: data.description,
      endDate: data.endDate,
    },
  });
  return res;
};

export const getId = async (id: string) => {
  const res = await db.project.findUnique({
    where: { id },
  });
  return res;
};

export const getAllProjects = async () => {
  const res = await db.project.findMany();
  return res;
};

export const updateProjectStatus = async (
  id: string,
  status: ProjectStatus
) => {
  const res = await db.project.update({
    where: { id },
    data: { status: status },
  });
  return res;
};

export const deleteProject = async (id: string) => {
  const res = await db.project.delete({
    where: { id },
  });
  return res;
};
