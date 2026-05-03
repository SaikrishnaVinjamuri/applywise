"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { DEV_USER_ID } from "@/lib/dev-user";

// ── Certifications ────────────────────────────────────────────
export async function createCertification(formData: FormData) {
  await prisma.certification.create({
    data: {
      name: formData.get("name") as string,
      issuer: formData.get("issuer") as string,
      issueDate: formData.get("issueDate") ? new Date(formData.get("issueDate") as string) : null,
      expiryDate: formData.get("expiryDate") ? new Date(formData.get("expiryDate") as string) : null,
      credentialId: (formData.get("credentialId") as string) || null,
      url: (formData.get("url") as string) || null,
      userId: DEV_USER_ID,
    },
  });
  revalidatePath("/profile");
}

export async function deleteCertification(id: string) {
  await prisma.certification.delete({ where: { id, userId: DEV_USER_ID } });
  revalidatePath("/profile");
}

// ── Social Links ──────────────────────────────────────────────
export async function upsertSocialLink(formData: FormData) {
  const platform = formData.get("platform") as string;
  const url = formData.get("url") as string;

  await prisma.socialLink.upsert({
    where: { userId_platform: { userId: DEV_USER_ID, platform } },
    update: { url },
    create: { platform, url, userId: DEV_USER_ID },
  });
  revalidatePath("/profile");
}

export async function deleteSocialLink(id: string) {
  await prisma.socialLink.delete({ where: { id } });
  revalidatePath("/profile");
}

// ── Cover Letters ─────────────────────────────────────────────
export async function createCoverLetter(formData: FormData) {
  await prisma.coverLetterVariant.create({
    data: {
      label: formData.get("label") as string,
      content: formData.get("content") as string,
      userId: DEV_USER_ID,
    },
  });
  revalidatePath("/profile");
}

export async function updateCoverLetter(id: string, formData: FormData) {
  await prisma.coverLetterVariant.update({
    where: { id, userId: DEV_USER_ID },
    data: {
      label: formData.get("label") as string,
      content: formData.get("content") as string,
    },
  });
  revalidatePath("/profile");
}

export async function deleteCoverLetter(id: string) {
  await prisma.coverLetterVariant.delete({ where: { id, userId: DEV_USER_ID } });
  revalidatePath("/profile");
}
