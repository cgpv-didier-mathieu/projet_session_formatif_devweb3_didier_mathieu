import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { connection } from "next/server";
import { Suspense } from "react";

type Props = {
  params: Promise<{ id: string }>;
};

// Extrait de code des generateMetadata provient de ChatGPT
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  await connection();

  const { id } = await params;

  const equipe = await prisma.equipes.findUnique({
    where: { id: Number(id) },
  });

  return {
    title: equipe ? equipe.nom : "Équipe introuvable",
    description: equipe
      ? `Liste des joueurs des ${equipe.nom}.`
      : "Équipe introuvable.",
  };
}

async function DetailsEquipe({ params }: Props) {
  await connection();

  const { id } = await params;

  const equipe = await prisma.equipes.findUnique({
    include: { joueurs: true },
    where: { id: Number(id) },
  });

  if (!equipe) {
    return <p>Équipe introuvable.</p>;
  }

  return (
    <div>
      <div>
        {equipe.logoUrl ? (
          <img
            src={equipe.logoUrl}
            alt={`Logo de l'équipe ${equipe.nom}`}
            className="h-full w-full object-contain"
            width={100}
            height={100}
          />
        ) : null}
        <h1>{equipe.nom}</h1>
      </div>
      <div className="mb-10 border-b border-slate-200 pb-6">
        <h1 className="text-4xl font-extrabold text-slate-950">
          Liste des joueurs
        </h1>
        {equipe.joueurs.map((j) => (
          <div key={j.id}>
            <p>
              #{j.numero} {j.prenom} {j.nom}
            </p>
            <p>
              {j.date_naissance.toLocaleDateString("fr-CA", {
                timeZone: "UTC",
              })}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PageDetailsEquipe({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-12">
      <Suspense fallback={<p>Chargement des détails de l'équipe...</p>}>
        <DetailsEquipe params={params} />
      </Suspense>
    </main>
  );
}
