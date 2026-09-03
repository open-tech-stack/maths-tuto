import type { Metadata } from "next";
import { Geist, Geist_Mono, STIX_Two_Text } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Police pensée pour accompagner les notations mathématiques
const stixTwo = STIX_Two_Text({
  variable: "--font-book",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "OL Maths | Plateforme d'apprentissage",
  description: "Cours, Exercices, Travaux Dirigés et Devoirs pour les mathématiques (Seconde, Première, Terminale).",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} ${stixTwo.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-white dark:bg-[#0F172A] transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}