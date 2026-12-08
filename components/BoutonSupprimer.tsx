"use client";

import { Trash2 } from "lucide-react";

type Props = {
  action: () => Promise<void>;
  message?: string;
};

export default function BoutonSupprimer({
  action,
  message = "Voulez-vous vraiment supprimer cet élément ?",
}: Props) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm(message)) {
          e.preventDefault();
        }
      }}
    >
      <button
        type="submit"
        className="rounded-lg cursor-pointer p-2 text-red-600 transition hover:bg-red-50 hover:text-red-700"
        aria-label="Supprimer"
      >
        <Trash2 size={22} />
      </button>
    </form>
  );
}
