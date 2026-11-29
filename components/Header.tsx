
"use client";

import Link from "next/link";
import { useState } from "react";

const navigation = [
  { label: "Início", href: "/" },
  { label: "Idiomas", href: "/#idiomas" },
  { label: "Nossa experiência", href: "/#metodologia" },
  { label: "Contato", href: "/#contato-formulario" },
];

function NovaSymbol() {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      className="h-8 w-8"
      aria-hidden="true"
    >
      <path
        d="M20 78V22L80 78V22"
        stroke="currentColor"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M50 8L55 23L70 28L55 33L50 48L45 33L30 28L45 23L50 8Z"
        fill="#B7A8FF"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/60 bg-[#F5F7FC]/90 px-5 py-3 shadow-[0_4px_24px_rgba(32,43,82,0.04)] backdrop-blur-xl transition-all duration-300 sm:px-8 lg:px-12 lg:py-4">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between gap-6">

          {/* Logo */}
          <Link
            href="/"
            aria-label="NOVA Language School - Página inicial"
            onClick={closeMenu}
            className="group flex shrink-0 items-center gap-3"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#202B52] text-white shadow-lg shadow-[#202B52]/15 transition-all duration-300 group-hover:-rotate-3 group-hover:scale-105">
              <NovaSymbol />
            </div>

            <div className="flex flex-col">
              <span className="text-[25px] font-extrabold leading-none tracking-[-0.075em] text-[#202B52]">
                NOVA<span className="text-[#536DFE]">.</span>
              </span>

              <span className="mt-1.5 text-[8px] font-bold tracking-[0.19em] text-[#8991A8]">
                LANGUAGE SCHOOL
              </span>
            </div>
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-1 rounded-full border border-white/80 bg-white/75 p-1.5 shadow-[0_4px_24px_rgba(32,43,82,0.05)] backdrop-blur-xl lg:flex"
          >
            {navigation.map((item, index) => (
              <Link
                key={item.label}
                href={item.href}
                className={`rounded-full px-5 py-3 text-[13px] font-semibold transition-all duration-200 ${
                  index === 0
                    ? "bg-[#EEF0FF] text-[#536DFE]"
                    : "text-[#68728D] hover:bg-[#F3F5FC] hover:text-[#202B52]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <Link
            href="/#contato-formulario"
            className="group hidden shrink-0 items-center gap-2 rounded-full bg-[#536DFE] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#536DFE]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#4258E8] hover:shadow-xl hover:shadow-[#536DFE]/30 lg:flex"
          >
            Aula experimental
            <ArrowIcon />
          </Link>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5E9F3] bg-white text-[#202B52] shadow-sm transition-all hover:border-[#536DFE]/30 hover:text-[#536DFE] lg:hidden"
          >
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {menuOpen ? (
                <path d="M18 6 6 18M6 6l12 12" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile navigation */}
        <div
          id="mobile-navigation"
          className={`grid transition-all duration-300 ease-in-out lg:hidden ${
            menuOpen
              ? "grid-rows-[1fr] opacity-100"
              : "pointer-events-none grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <nav
              aria-label="Navegação mobile"
              className="mt-4 rounded-3xl border border-[#E9ECF5] bg-white p-3 shadow-[0_12px_40px_rgba(32,43,82,0.10)]"
            >
              <div className="flex flex-col">
                {navigation.map((item, index) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={closeMenu}
                    className={`flex items-center justify-between rounded-2xl px-4 py-4 text-sm font-semibold transition-colors ${
                      index === 0
                        ? "bg-[#EEF0FF] text-[#536DFE]"
                        : "text-[#68728D] hover:bg-[#F5F7FC] hover:text-[#202B52]"
                    }`}
                  >
                    {item.label}

                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M7 17 17 7M7 7h10v10" />
                    </svg>
                  </Link>
                ))}
              </div>

              <div className="mt-3 border-t border-[#EEF0F6] pt-3">
                <Link
                  href="/#contato-formulario"
                  onClick={closeMenu}
                  className="group flex items-center justify-center gap-2 rounded-2xl bg-[#536DFE] px-5 py-4 text-sm font-semibold text-white shadow-lg shadow-[#536DFE]/20 transition-colors hover:bg-[#4258E8]"
                >
                  Agendar aula experimental
                  <ArrowIcon />
                </Link>

                <p className="mt-3 text-center text-[10px] font-semibold tracking-[0.16em] text-[#A0A7BA]">
                  NOVA LANGUAGE SCHOOL
                </p>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
