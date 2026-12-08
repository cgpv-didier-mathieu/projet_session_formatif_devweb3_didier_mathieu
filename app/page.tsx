// Style de l'application entièrement généré avec l'aide de ChatGPT.
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accueil",
  description: "Page d'accueil de mon projet de session.",
};

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <div className="rounded-2xl bg-slate-950 px-8 py-20 text-center text-white shadow-xl">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-red-500">
          Gestion de hockey
        </p>

        <h1 className="mb-6 text-4xl font-extrabold sm:text-6xl">
          Bienvenue sur <span className="text-red-500">Hockey Manager</span>
        </h1>

        <p className="mx-auto max-w-2xl text-lg text-slate-300">
          Bienvenue sur mon projet de session formatif!
        </p>
      </div>
    </main>
  );
}
