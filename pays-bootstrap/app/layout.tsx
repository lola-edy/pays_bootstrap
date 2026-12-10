import type { Metadata } from "next";
import { Suspense } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css"; // styles du projet, chargés APRÈS Bootstrap pour pouvoir le surcharger
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Atlas des pays",
  description: "Drapeau, monnaie et population des pays du monde, par région",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" data-scroll-behavior="smooth">
      <body>
        <Suspense
          fallback={
            <nav className="navbar bg-body-tertiary border-bottom">
              <div className="container">
                <span className="navbar-brand fw-bold">Atlas des pays</span>
              </div>
            </nav>
           }
        >
          <Navbar />
        </Suspense>
        <main className="container py-4">{children}</main>
      </body>
    </html>
  );
}