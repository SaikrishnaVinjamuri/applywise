"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { DEV_USER_ID } from "@/lib/dev-user";

export async function createSkill(formData: FormData) {
  await prisma.skill.create({
    data: {
      name: formData.get("name") as string,
      category: formData.get("category") as string,
      proficiency: (formData.get("proficiency") as string) || "intermediate",
      yearsUsed: formData.get("yearsUsed") ? Number(formData.get("yearsUsed")) : null,
      userId: DEV_USER_ID,
    },
  });

  revalidatePath("/profile");
}

export async function deleteSkill(id: string) {
  await prisma.skill.delete({ where: { id, userId: DEV_USER_ID } });
  revalidatePath("/profile");
}
