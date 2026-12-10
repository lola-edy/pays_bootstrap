"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { REGIONS } from "@/lib/regions";

const LINKS = [
  { href: "/", label: "Accueil" },
  ...REGIONS.map((region) => ({ href: `/region/${region.slug}`, label: region.label })),
];

export default function Navbar() {
  const [open, setOpen] = useState(false); // état du menu sur petit écran
  const pathname = usePathname(); // URL courante, pour signaler le lien actif

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary border-bottom">
      <div className="container">
        <Link className="navbar-brand fw-bold" href="/">
          Atlas des pays 
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          aria-controls="main-menu"
          aria-expanded={open}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen(!open)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div id="main-menu" className={`collapse navbar-collapse ${open ? "show" : ""}`}>
          <ul className="navbar-nav ms-auto">
            {LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <li className="nav-item" key={link.href}>
                  <Link
                    href={link.href}
                    className={`nav-link ${active ? "active" : ""}`}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </nav>
  );
}