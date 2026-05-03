"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { DEV_USER_ID } from "@/lib/dev-user";

export async function createEducation(formData: FormData) {
  const highlightsRaw = formData.get("highlights") as string;
  const highlights = highlightsRaw
    ? highlightsRaw.split("\n").map((h) => h.trim()).filter(Boolean)
    : [];

  await prisma.education.create({
    data: {
      institution: formData.get("institution") as string,
      degree: formData.get("degree") as string,
      field: formData.get("field") as string,
      startDate: formData.get("startDate") ? new Date(formData.get("startDate") as string) : null,
      endDate: formData.get("endDate") ? new Date(formData.get("endDate") as string) : null,
      gpa: (formData.get("gpa") as string) || null,
      highlights,
      userId: DEV_USER_ID,
    },
  });

  revalidatePath("/profile");
}

export async function updateEducation(id: string, formData: FormData) {
  const highlightsRaw = formData.get("highlights") as string;
  const highlights = highlightsRaw
    ? highlightsRaw.split("\n").map((h) => h.trim()).filter(Boolean)
    : [];

  await prisma.education.update({
    where: { id, userId: DEV_USER_ID },
    data: {
      institution: formData.get("institution") as string,
      degree: formData.get("degree") as string,
      field: formData.get("field") as string,
      startDate: formData.get("startDate") ? new Date(formData.get("startDate") as string) : null,
      endDate: formData.get("endDate") ? new Date(formData.get("endDate") as string) : null,
      gpa: (formData.get("gpa") as string) || null,
      highlights,
    },
  });

  revalidatePath("/profile");
}

export async function deleteEducation(id: string) {
  await prisma.education.delete({ where: { id, userId: DEV_USER_ID } });
  revalidatePath("/profile");
}
