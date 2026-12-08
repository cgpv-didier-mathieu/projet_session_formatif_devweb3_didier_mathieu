"use client";

import { creerEquipe } from "@/app/actions/equipes.actions";
import { useActionState } from "react";

export default function NouvelleEquipe() {
  const [state, formAction, pending] = useActionState(creerEquipe, {});

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-6 py-12">
      <div className="mb-8 border-b border-slate-200 pb-6">
        <p className="mb-2 text-sm font-bold uppercase tracking-widest text-red-600">
          Hockey Manager
        </p>

        <h1 className="text-4xl font-extrabold text-slate-950">
          Ajouter une équipe
        </h1>

        <p className="mt-2 text-slate-500">
          Remplissez les informations pour ajouter une nouvelle équipe.
        </p>
      </div>

      <form
        action={formAction}
        className="space-y-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
      >
        <div>
          <label
            htmlFor="nom"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Nom de l'équipe
          </label>

          <input
            type="text"
            id="nom"
            name="nom"
            required
            placeholder="Ex. : Canadiens de Montréal"
            className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
          />
        </div>

        <div>
          <label
            htmlFor="logoUrl"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            URL du logo
          </label>

          <textarea
            id="logoUrl"
            name="logoUrl"
            placeholder="https://exemple.com/logo.png"
            rows={3}
            className="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
          />
        </div>

        {state?.erreur && (
          <p
            aria-live="polite"
            className="rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
          >
            {state.erreur}
          </p>
        )}

        {state?.succes && (
          <p className="rounded-lg bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
            Équipe ajoutée avec succès !
          </p>
        )}

        <div className="flex justify-end border-t border-slate-100 pt-5">
          <button
            type="submit"
            disabled={pending}
            className="cursor-pointer rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {pending ? "Ajout en cours…" : "Ajouter l'équipe"}
          </button>
        </div>
      </form>
    </main>
  );
}
