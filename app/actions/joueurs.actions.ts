"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function supprimerJoueur(id: number) {
  const joueur = await prisma.joueurs.findUnique({
    where: { id },
    select: { id_equipe: true },
  });

  await prisma.joueurs.delete({
    where: { id },
  });

  if (joueur?.id_equipe) {
    revalidatePath(`/equipes/${joueur.id_equipe}`);
  }

  revalidatePath("/equipes");
}
