
import Link from "next/link";

const navigation = [
  { label: "Início", href: "/" },
  { label: "Idiomas", href: "/#idiomas" },
  { label: "Metodologia", href: "/#metodologia" },
  { label: "Sobre", href: "/#sobre" },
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

export default function Header() {
  return (
    <header className="relative z-50 w-full px-5 pt-5 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6">

        {/* Logo NOVA */}
        <Link
          href="/"
          aria-label="NOVA Language School - Página inicial"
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
        <nav className="hidden items-center gap-1 rounded-full border border-white/80 bg-white/75 p-1.5 shadow-[0_4px_24px_rgba(32,43,82,0.05)] backdrop-blur-xl lg:flex">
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

        {/* Actions */}
        <div className="hidden shrink-0 items-center gap-5 sm:flex">
          <Link
            href="/login"
            className="group flex items-center gap-1.5 text-sm font-semibold text-[#202B52] transition-colors hover:text-[#536DFE]"
          >
            Entrar

            <svg
              className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>
          </Link>

          <Link
            href="/#contato"
            className="group flex items-center gap-2 rounded-full bg-[#536DFE] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#536DFE]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#4258E8] hover:shadow-xl hover:shadow-[#536DFE]/30"
          >
            Começar agora

            <svg
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Mobile action */}
        <Link
          href="/#contato"
          className="flex items-center gap-2 rounded-full bg-[#536DFE] px-4 py-3 text-xs font-semibold text-white shadow-lg shadow-[#536DFE]/20 sm:hidden"
        >
          Começar
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </header>
  );
}
