"use server";

import { db } from "@/db";
import { Project, ProjectStatus } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { ProjectSchema } from "./project";
import { z } from "zod";

export const createProject = async (data: z.infer<typeof ProjectSchema>) => {
  try {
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
  } catch (error) {
    console.log("Database not connected, returning null");
    return null;
  }
};

export const getId = async (id: string) => {
  try {
    const res = await db.project.findUnique({
      where: { id },
    });
    return res;
  } catch (error) {
    console.log("Database not connected, returning null");
    return null;
  }
};

export const getAllProjects = async () => {
  try {
    const res = await db.project.findMany();
    return res;
  } catch (error) {
    console.log("Database not connected, returning empty array");
    return [];
  }
};

export const updateProjectStatus = async (
  id: string,
  status: ProjectStatus
) => {
  try {
    const res = await db.project.update({
      where: { id },
      data: { status: status },
    });
    return res;
  } catch (error) {
    console.log("Database not connected, returning null");
    return null;
  }
};

export const deleteProject = async (id: string) => {
  try {
    const res = await db.project.delete({
      where: { id },
    });
    return res;
  } catch (error) {
    console.log("Database not connected, returning null");
    return null;
  }
};
