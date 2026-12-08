import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import PiedDePage from "@/components/PiedDePage";
import Entete from "@/components/EnTete";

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
        <Entete />
        {children}
        <PiedDePage />
      </body>
    </html>
  );
}
