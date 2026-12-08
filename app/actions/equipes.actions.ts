"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

interface ResultatAction {
  erreur?: string;
  succes?: boolean;
}

export async function creerEquipe(
  etatPrecedent: ResultatAction,
  formData: FormData,
): Promise<ResultatAction> {
  const nom = formData.get("nom") as string;
  const logoUrl = formData.get("logoUrl") as string;

  if (!nom || nom.trim().length === 0) {
    return { erreur: "Le nom est requis." };
  }

  if (!logoUrl || logoUrl.trim().length === 0) {
    return { erreur: "L'URL du logo est requise." };
  }

  await prisma.equipes.create({
    data: { nom: nom.trim(), logoUrl: logoUrl.trim() },
  });

  revalidatePath("/equipes");
  return { succes: true };
}

export async function supprimerEquipe(id: number) {
  await prisma.equipes.delete({
    where: { id },
  });

  revalidatePath("/equipes");
}
