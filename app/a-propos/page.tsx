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

        <p className="text-lg leading-relaxed text-slate-600">
          Cette application a été créée par moi.
        </p>
      </div>
    </main>
  );
}
