import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Joueurs",
  description: "Page qui va afficher la liste des joueurs de mon application.",
};

export default function PageJoueurs() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-12">
      <div className="mb-10 border-b border-slate-200 pb-6">
        <h1 className="text-4xl font-extrabold text-slate-950">
          Liste des joueurs
        </h1>

        <p className="mt-2 text-slate-500">Consultez les joueurs de hockey.</p>
      </div>
    </main>
  );
}
