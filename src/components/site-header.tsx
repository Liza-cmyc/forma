"use client";

import { useEffect, useState } from "react";
import { asset } from "@/lib/base-path";

const navLinks = [
  { href: "/projects/redline", label: "Проекты" },
  { href: "/#about", label: "О студии" },
  { href: "/contacts", label: "Контакт" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-forma-line bg-forma-ink/80 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a
          href={asset("/")}
          className="font-display text-base tracking-[0.2em] text-forma-paper transition-opacity hover:opacity-80"
        >
          ФОРМА
        </a>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Основная навигация">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={asset(link.href)}
              className="text-sm text-forma-body transition-colors hover:text-forma-paper"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href={asset("/contacts")}
          className="rounded-full border border-forma-line px-5 py-2.5 text-sm text-forma-paper transition-colors hover:border-forma-accent hover:text-forma-accent"
        >
          Обсудить проект
        </a>
      </div>
    </header>
  );
}
