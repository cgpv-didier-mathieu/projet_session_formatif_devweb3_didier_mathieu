import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { connection } from "next/server";
import { Suspense } from "react";
import Link from "next/link";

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
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {equipes.map((e) => (
        <Link
          key={e.id}
          href={`/equipes/${e.id}`}
          className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
        >
          <div className="mb-6 flex h-36 w-36 items-center justify-center rounded-full bg-slate-100 p-4">
            {e.logoUrl ? (
              <img
                src={e.logoUrl}
                alt={`Logo de l'équipe ${e.nom}`}
                className="h-full w-full object-contain"
                width={100}
                height={100}
              />
            ) : null}
          </div>

          <h2 className="text-center text-xl font-extrabold text-slate-900">
            {e.nom}
          </h2>

          <div className="mt-4 rounded-full bg-red-50 px-4 py-2 text-sm font-bold text-red-600">
            {e.joueurs.length} joueurs
          </div>
        </Link>
      ))}
    </div>
  );
}

export default function PageEquipes() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-12">
      <div className="mb-10 border-b border-slate-200 pb-6">
        <p className="mb-2 text-sm font-bold uppercase tracking-widest text-red-600">
          Hockey Manager
        </p>

        <h1 className="text-4xl font-extrabold text-slate-950">
          Liste des équipes
        </h1>

        <p className="mt-2 text-slate-500">
          Consultez les équipes et leurs effectifs.
        </p>
        <Link
          href="/equipes/nouveau"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700 hover:shadow-md"
        >
          <span className="text-lg">+</span>
          Ajouter une équipe
        </Link>
      </div>

      <Suspense
        fallback={
          <p className="py-10 text-center font-semibold text-slate-500">
            Chargement de la liste des équipes...
          </p>
        }
      >
        <ListeEquipes />
      </Suspense>
    </main>
  );
}
