import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Equipes",
  description: "Page qui va afficher la liste des équipes de mon application.",
};

export default function PageEquipes() {
  return (
    <main>
      <h1>Liste des équipes</h1>
    </main>
  );
}
