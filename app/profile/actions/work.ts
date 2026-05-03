"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { DEV_USER_ID } from "@/lib/dev-user";

export async function createWorkExperience(formData: FormData) {
  const highlightsRaw = formData.get("highlights") as string;
  const highlights = highlightsRaw
    ? highlightsRaw.split("\n").map((h) => h.trim()).filter(Boolean)
    : [];

  await prisma.workExperience.create({
    data: {
      company: formData.get("company") as string,
      title: formData.get("title") as string,
      location: (formData.get("location") as string) || null,
      startDate: new Date(formData.get("startDate") as string),
      endDate: formData.get("endDate") ? new Date(formData.get("endDate") as string) : null,
      isCurrent: formData.get("isCurrent") === "true",
      description: formData.get("description") as string,
      highlights,
      userId: DEV_USER_ID,
    },
  });

  revalidatePath("/profile");
}

export async function updateWorkExperience(id: string, formData: FormData) {
  const highlightsRaw = formData.get("highlights") as string;
  const highlights = highlightsRaw
    ? highlightsRaw.split("\n").map((h) => h.trim()).filter(Boolean)
    : [];

  await prisma.workExperience.update({
    where: { id, userId: DEV_USER_ID },
    data: {
      company: formData.get("company") as string,
      title: formData.get("title") as string,
      location: (formData.get("location") as string) || null,
      startDate: new Date(formData.get("startDate") as string),
      endDate: formData.get("endDate") ? new Date(formData.get("endDate") as string) : null,
      isCurrent: formData.get("isCurrent") === "true",
      description: formData.get("description") as string,
      highlights,
    },
  });

  revalidatePath("/profile");
}

export async function deleteWorkExperience(id: string) {
  await prisma.workExperience.delete({ where: { id, userId: DEV_USER_ID } });
  revalidatePath("/profile");
}
