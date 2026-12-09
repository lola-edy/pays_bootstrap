import type { Metadata } from "next";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css"; // styles du projet, chargés APRÈS Bootstrap pour pouvoir le surcharger
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Météo RWD",
  description: "La météo des grandes villes françaises, sur tous les écrans",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body>
        <Navbar />
        <main className="container py-4">{children}</main>
      </body>
    </html>
  );
}