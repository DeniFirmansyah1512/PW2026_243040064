"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getLabItems(searchQuery?: string) {
  const query = (searchQuery || "").trim();

  return await prisma.labItem.findMany({
    where: query
      ? {
          OR: [
            { name: { contains: query, mode: "insensitive" } },
            { location: { contains: query, mode: "insensitive" } },
          ],
        }
      : undefined,
    orderBy: { createdAt: "desc" },
  });
}

export async function createLabItem(formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  const location = String(formData.get("location") || "").trim();
  const isAvailable = formData.get("isAvailable") === "on";

  if (!name || !location) return;

  await prisma.labItem.create({
    data: {
      name,
      location,
      isAvailable,
    },
  });

  revalidatePath("/");
}

export async function updateLabItem(formData: FormData) {
  const id = Number(formData.get("id"));
  const name = String(formData.get("name") || "").trim();
  const location = String(formData.get("location") || "").trim();
  const isAvailable = formData.get("isAvailable") === "on";

  if (!id || !name || !location) return;

  await prisma.labItem.update({
    where: { id },
    data: {
      name,
      location,
      isAvailable,
    },
  });

  revalidatePath("/");
}

export async function deleteLabItem(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!id) return;

  await prisma.labItem.delete({
    where: { id },
  });

  revalidatePath("/");
}
