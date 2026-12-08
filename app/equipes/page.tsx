import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { connection } from "next/server";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Equipes",
  description: "Page qui va afficher la liste des équipes de mon application.",
};

async function ListeEquipes() {
  await connection();

  const equipes = await prisma.equipes.findMany({
    include: {
      joueurs: true,
    },
  });

  return (
    <div>
      {equipes.map((e) => (
        <div key={e.id}>
          <h2>{e.nom}</h2>
          {e.logoUrl ? (
            <img
              src={e.logoUrl}
              alt={`Logo de l'équipe ${e.nom}`}
              width={100}
              height={100}
            />
          ) : null}
        </div>
      ))}
    </div>
  );
}

export default function PageEquipes() {
  return (
    <main>
      <h1>Liste des équipes</h1>
      <Suspense fallback={<p>Chargement de la liste des équipes...</p>}>
        <ListeEquipes />
      </Suspense>
    </main>
  );
}
