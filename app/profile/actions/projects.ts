"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { DEV_USER_ID } from "@/lib/dev-user";

function parseLines(value: string | null) {
  return value ? value.split("\n").map((s) => s.trim()).filter(Boolean) : [];
}

export async function createProject(formData: FormData) {
  await prisma.project.create({
    data: {
      name: formData.get("name") as string,
      description: formData.get("description") as string,
      techStack: parseLines(formData.get("techStack") as string),
      url: (formData.get("url") as string) || null,
      repoUrl: (formData.get("repoUrl") as string) || null,
      highlights: parseLines(formData.get("highlights") as string),
      startDate: formData.get("startDate") ? new Date(formData.get("startDate") as string) : null,
      endDate: formData.get("endDate") ? new Date(formData.get("endDate") as string) : null,
      userId: DEV_USER_ID,
    },
  });

  revalidatePath("/profile");
}

export async function updateProject(id: string, formData: FormData) {
  await prisma.project.update({
    where: { id, userId: DEV_USER_ID },
    data: {
      name: formData.get("name") as string,
      description: formData.get("description") as string,
      techStack: parseLines(formData.get("techStack") as string),
      url: (formData.get("url") as string) || null,
      repoUrl: (formData.get("repoUrl") as string) || null,
      highlights: parseLines(formData.get("highlights") as string),
      startDate: formData.get("startDate") ? new Date(formData.get("startDate") as string) : null,
      endDate: formData.get("endDate") ? new Date(formData.get("endDate") as string) : null,
    },
  });

  revalidatePath("/profile");
}

export async function deleteProject(id: string) {
  await prisma.project.delete({ where: { id, userId: DEV_USER_ID } });
  revalidatePath("/profile");
}
