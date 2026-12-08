import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Joueurs",
  description: "Page qui va afficher la liste des joueurs de mon application.",
};

export default function PageJoueurs() {
  return (
    <main>
      <h1>Liste des joueurs</h1>
    </main>
  );
}
