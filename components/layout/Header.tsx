"use client";

import { useState, type MouseEvent } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Cardápio", href: "#cardapio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function handleNavigation(
  event: MouseEvent<HTMLAnchorElement>,
  href: string,
) {
  event.preventDefault();

  const section = document.querySelector(href);

  if (!section) {
    console.error(`Seção não encontrada: ${href}`);
    return;
  }

  const headerHeight = 80;
  const startPosition = window.scrollY;
  const targetPosition =
    section.getBoundingClientRect().top + window.scrollY - headerHeight;

  const distance = targetPosition - startPosition;
  const duration = 700;
  let startTime: number | null = null;

  function animateScroll(currentTime: number) {
    if (startTime === null) {
      startTime = currentTime;
    }

    const elapsedTime = currentTime - startTime;
    const progress = Math.min(elapsedTime / duration, 1);

    const easeInOut =
      progress < 0.5
        ? 2 * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 2) / 2;

    window.scrollTo(0, startPosition + distance * easeInOut);

    if (progress < 1) {
      requestAnimationFrame(animateScroll);
    }
  }

  requestAnimationFrame(animateScroll);
  setIsMenuOpen(false);
}
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-12">
        <a
          href="#home"
          onClick={(event) => handleNavigation(event, "#home")}
          className="text-xl font-extrabold uppercase tracking-wide text-white transition-colors hover:text-orange-500 sm:text-2xl"
        >
          Black Burger House
        </a>

        <nav
          className="hidden items-center gap-10 md:flex"
          aria-label="Navegação principal"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(event) => handleNavigation(event, link.href)}
              className="text-sm font-medium uppercase tracking-wide text-white/90 transition-colors hover:text-orange-500"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="https://wa.me/5511999999999"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-lg bg-orange-600 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:scale-[1.03] hover:bg-orange-700 md:inline-flex"
        >
          Peça Agora
        </a>

        <button
          type="button"
          onClick={() => setIsMenuOpen((previous) => !previous)}
          aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          className="rounded-md p-2 text-white transition-colors hover:text-orange-500 md:hidden"
        >
          {isMenuOpen ? (
            <X size={28} aria-hidden="true" />
          ) : (
            <Menu size={28} aria-hidden="true" />
          )}
        </button>
      </div>

      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-neutral-800 bg-neutral-950 px-5 py-6 md:hidden"
        >
          <nav
            className="flex flex-col gap-5"
            aria-label="Navegação mobile"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => handleNavigation(event, link.href)}
                className="text-base font-medium uppercase tracking-wide text-white transition-colors hover:text-orange-500"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="https://wa.me/5511999999999"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMenuOpen(false)}
            className="mt-6 flex w-full items-center justify-center rounded-lg bg-orange-600 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-orange-700"
          >
            Peça Agora
          </a>
        </div>
      )}
    </header>
  );
}