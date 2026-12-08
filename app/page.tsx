import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accueil",
  description: "Page d'accueil de mon projet de session.",
};

export default function Home() {
  return (
    <main>
      <h1>Page d'accueil</h1>
      <p>Bienvenue sur mon projet de session formatif!</p>
    </main>
  );
}
