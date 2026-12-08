"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function creerEquipe(
  prevState: { erreur: string } | undefined,
  formData: FormData,
) {
  const nom = formData.get("nom") as string;
  const logoUrl = formData.get("logoUrl") as string;

  if (!nom || !logoUrl) {
    return { erreur: "Tous les champs obligatoires doivent être remplis." };
  }

  await prisma.equipes.create({
    data: { nom, logoUrl },
  });

  revalidatePath("/equipes");
}

export async function supprimerEquipe(id: number) {
  await prisma.equipes.delete({
    where: { id },
  });

  revalidatePath("/equipes");
}
