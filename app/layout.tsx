import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import PiedDePage from "@/components/PiedDePage";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hockey Manager",
  description: "Application de gestion d'équipes et de joueurs de hockey.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body
        className={`${geistSans.variable} antialiased flex min-h-screen flex-col`}
      >
        <nav className="bg-slate-950 text-white shadow-lg">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-5 sm:flex-row">
            <h2 className="text-2xl font-extrabold tracking-wide">
              <span className="text-red-500">HOCKEY</span> MANAGER
            </h2>

            <div className="flex flex-wrap justify-center gap-6 text-sm font-semibold">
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
            </div>
          </div>
        </nav>
        {children}
        <PiedDePage />
      </body>
    </html>
  );
}
