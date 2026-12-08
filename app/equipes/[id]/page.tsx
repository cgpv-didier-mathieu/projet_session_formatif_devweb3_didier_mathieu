import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { connection } from "next/server";
import { Suspense } from "react";
import Link from "next/link";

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

  const joueurs = await prisma.joueurs.findMany({
    where: { id_equipe: Number(id) },
    orderBy: { numero: "asc" },
  });

  if (!equipe) {
    return (
      <p className="rounded-xl border border-red-200 bg-red-50 p-6 text-center font-semibold text-red-700">
        Équipe introuvable.
      </p>
    );
  }

  return (
    <div>
      {/** Symbole de la flèche avec alt + 27 ← */}
      <Link
        href="/equipes"
        className="mb-4 inline-flex w-fit items-center gap-2 rounded-md px-2 py-1 text-sm font-semibold text-slate-600 transition hover:bg-slate-200 hover:text-red-600"
      >
        ← Retour aux équipes
      </Link>
      <div className="mb-10 flex flex-col items-center gap-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:flex-row">
        {equipe.logoUrl ? (
          <div className="flex h-36 w-36 shrink-0 items-center justify-center rounded-full bg-slate-100 p-4">
            <img
              src={equipe.logoUrl}
              alt={`Logo de l'équipe ${equipe.nom}`}
              className="h-full w-full object-contain"
              width={100}
              height={100}
            />
          </div>
        ) : null}

        <div className="text-center sm:text-left">
          <h1 className="text-3xl font-extrabold text-slate-950">
            {equipe.nom}
          </h1>
          <p className="mt-2 font-medium text-slate-500">
            {equipe.joueurs.length} joueurs
          </p>
        </div>
      </div>
      <div>
        <div className="mb-6 border-b border-slate-200 pb-4">
          <h2 className="text-2xl font-extrabold text-slate-950">
            Liste des joueurs
          </h2>
          <p className="mt-2 text-slate-500">
            Consultez les joueurs de cette équipe.
          </p>
        </div>

        {joueurs.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {joueurs.map((j) => (
              <div
                key={j.id}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red-50 text-lg font-extrabold text-red-600">
                    {j.numero}
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900">
                      {j.prenom} {j.nom}
                    </h3>
                    <p className="text-sm text-slate-500">Joueur #{j.numero}</p>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-3">
                  <p className="text-sm text-slate-500">Date de naissance</p>
                  <p className="mt-1 font-medium text-slate-700">
                    {j.date_naissance.toLocaleDateString("fr-CA", {
                      timeZone: "UTC",
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-slate-200 bg-white p-6 text-center text-slate-500">
            Aucun joueur n'est inscrit dans cette équipe.
          </p>
        )}
      </div>
    </div>
  );
}

export default function PageDetailsEquipe({ params }: Props) {
  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-6 py-12">
      <Suspense
        fallback={
          <p className="py-10 text-center font-semibold text-slate-500">
            Chargement des détails de l'équipe...
          </p>
        }
      >
        <DetailsEquipe params={params} />
      </Suspense>
    </main>
  );
}
