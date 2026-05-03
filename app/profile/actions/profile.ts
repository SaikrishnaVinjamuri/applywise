"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { DEV_USER_ID } from "@/lib/dev-user";

export async function upsertProfile(formData: FormData) {
  const data = {
    firstName: formData.get("firstName") as string,
    lastName: formData.get("lastName") as string,
    headline: formData.get("headline") as string,
    summary: formData.get("summary") as string,
    phone: (formData.get("phone") as string) || null,
    location: formData.get("location") as string,
    website: (formData.get("website") as string) || null,
    willingToRelocate: formData.get("willingToRelocate") === "true",
    preferredWorkType: (formData.get("preferredWorkType") as string) || "hybrid",
    salaryMin: formData.get("salaryMin") ? Number(formData.get("salaryMin")) : null,
    salaryMax: formData.get("salaryMax") ? Number(formData.get("salaryMax")) : null,
    yearsOfExperience: formData.get("yearsOfExperience") ? Number(formData.get("yearsOfExperience")) : null,
  };

  await prisma.profile.upsert({
    where: { userId: DEV_USER_ID },
    update: data,
    create: { ...data, userId: DEV_USER_ID },
  });

  revalidatePath("/profile");
}
