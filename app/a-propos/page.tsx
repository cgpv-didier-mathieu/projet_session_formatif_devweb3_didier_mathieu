import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "À propos",
  description: "Page d'à propos de mon projet de session.",
};

export default function PageAPropos() {
  return (
    <main>
      <h1>À propos</h1>
      <p>Cette application a été créée par moi.</p>
    </main>
  );
}
