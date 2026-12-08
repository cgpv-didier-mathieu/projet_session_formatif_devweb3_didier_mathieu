import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "À propos",
  description: "Page d'à propos de mon projet de session.",
};

export default function PageAPropos() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-12">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="mb-2 text-sm font-bold uppercase tracking-widest text-red-600">
          Hockey Manager
        </p>

        <h1 className="mb-6 text-4xl font-extrabold text-slate-950">
          À propos
        </h1>

        <p className="mb-6 text-lg leading-relaxed text-slate-600">
          Ce projet est un travail formatif réalisé dans le cadre du cours
          DevWeb3. Il consiste à développer une application Web permettant
          d'ajouter, de consulter, de modifier et de supprimer des équipes et
          des joueurs de hockey.
        </p>

        <p className="mb-3 font-semibold text-slate-900">
          Technologies utilisées :
        </p>

        <ul className="mb-6 list-inside list-disc space-y-2 text-slate-600">
          <li>Next.js et React</li>
          <li>TypeScript</li>
          <li>Tailwind CSS</li>
          <li>Prisma</li>
          <li>MariaDB</li>
        </ul>

        <p className="text-slate-600">
          Ce projet a été réalisé par Didier Mathieu.
        </p>

        <p className="mt-2 text-sm text-slate-500">
          Le visuel de l'application a été réalisé avec l'aide de ChatGPT.
        </p>
      </div>
    </main>
  );
}
