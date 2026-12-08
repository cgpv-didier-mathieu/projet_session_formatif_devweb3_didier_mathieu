import Link from "next/link";

export default function Entete() {
  return (
    <header className="bg-slate-950 text-white shadow-lg">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-5 sm:flex-row">
        <h2 className="text-2xl font-extrabold tracking-wide">
          <span className="text-red-500">HOCKEY</span> MANAGER
        </h2>

        <nav className="flex flex-wrap justify-center gap-6 text-sm font-semibold">
          <Link href="/" className="transition hover:text-red-400">
            Accueil
          </Link>

          <Link href="/equipes" className="transition hover:text-red-400">
            Équipes
          </Link>

          <Link href="/joueurs" className="transition hover:text-red-400">
            Joueurs
          </Link>

          <Link href="/a-propos" className="transition hover:text-red-400">
            À propos
          </Link>
        </nav>
      </div>
    </header>
  );
}
