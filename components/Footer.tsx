
import Link from "next/link";

function NovaSymbol() {
    return (
        <svg
            viewBox="0 0 100 100"
            fill="none"
            className="h-9 w-9"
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

export default function Footer() {
    return (
        <footer className="relative overflow-hidden bg-[#202B52] px-5 pb-8 pt-16 text-white sm:px-8 sm:pt-20 lg:px-12">

            {/* Background effects */}
            <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[#536DFE]/10 blur-[120px]" />
            <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-[#B7A8FF]/10 blur-[120px]" />

            <div className="relative mx-auto max-w-7xl">

                {/* Main footer */}
                <div className="grid gap-12 border-b border-white/10 pb-12 lg:grid-cols-[1.4fr_1fr_1fr] lg:gap-16">

                    {/* Brand */}
                    <div className="max-w-sm">

                        <Link
                            href="/"
                            aria-label="NOVA Language School - Página inicial"
                            className="group inline-flex items-center gap-3"
                        >
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white transition-all duration-300 group-hover:-rotate-3 group-hover:bg-white/10">
                                <NovaSymbol />
                            </div>

                            <div className="flex flex-col">
                                <span className="text-3xl font-extrabold leading-none tracking-[-0.075em] text-white">
                                    NOVA<span className="text-[#B7A8FF]">.</span>
                                </span>

                                <span className="mt-1.5 text-[8px] font-bold tracking-[0.2em] text-[#B7A8FF]">
                                    LANGUAGE SCHOOL
                                </span>
                            </div>
                        </Link>

                        <p className="mt-6 text-sm leading-7 text-white/55">
                            Aprender um novo idioma é descobrir novas formas
                            de se conectar com o mundo. Estamos aqui para
                            fazer parte dessa jornada.
                        </p>

                        <div className="mt-7 flex items-center gap-3">
                            <span className="h-2 w-2 rounded-full bg-[#536DFE]" />

                            <span className="text-xs font-medium tracking-wide text-white/60">
                                Novas línguas. Novas possibilidades.
                            </span>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h3 className="text-sm font-semibold text-white">
                            Explore
                        </h3>

                        <ul className="mt-6 space-y-4">
                            <li>
                                <Link
                                    href="/"
                                    className="text-sm text-white/55 transition hover:text-[#B7A8FF]"
                                >
                                    Início
                                </Link>
                            </li>

                            <li>
                                <Link
                                    href="/#idiomas"
                                    className="text-sm text-white/55 transition hover:text-[#B7A8FF]"
                                >
                                    Idiomas
                                </Link>
                            </li>

                            <li>
                                <Link
                                    href="/#metodologia"
                                    className="text-sm text-white/55 transition hover:text-[#B7A8FF]"
                                >
                                    Metodologia
                                </Link>
                            </li>

                            <li>
                                <Link
                                    href="/#sobre"
                                    className="text-sm text-white/55 transition hover:text-[#B7A8FF]"
                                >
                                    Sobre nós
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Useful links */}
                    <div>
                        <h3 className="text-sm font-semibold text-white">
                            Acesso e contato
                        </h3>

                        <ul className="mt-6 space-y-4">
                            <li>
                                <Link
                                    href="/login"
                                    className="text-sm text-white/55 transition hover:text-[#B7A8FF]"
                                >
                                    Área do aluno
                                </Link>
                            </li>

                            <li>
                                <Link
                                    href="/#contato"
                                    className="text-sm text-white/55 transition hover:text-[#B7A8FF]"
                                >
                                    Aula experimental
                                </Link>
                            </li>

                            <li>
                                <Link
                                    href="/#contato-formulario"
                                    className="text-sm text-white/55 transition hover:text-[#B7A8FF]"
                                >
                                    Entre em contato
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Footer bottom */}
                <div className="flex flex-col gap-5 pt-7 sm:flex-row sm:items-center sm:justify-between">

                    <p className="text-xs text-white/40">
                        © NOVA Language School. Todos os direitos reservados.
                    </p>

                    <div className="flex flex-wrap items-center gap-5">
                        <Link
                            href="/privacidade"
                            className="text-xs text-white/40 transition hover:text-[#B7A8FF]"
                        >
                            Privacidade
                        </Link>

                        <Link
                            href="/termos"
                            className="text-xs text-white/40 transition hover:text-[#B7A8FF]"
                        >
                            Termos de uso
                        </Link>

                        <a
                            href="#"
                            aria-label="Voltar ao topo"
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:border-[#536DFE]/50 hover:bg-[#536DFE]"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                className="h-4 w-4"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path d="m18 15-6-6-6 6" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
