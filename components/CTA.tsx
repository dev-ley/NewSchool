
import Link from "next/link";

export default function CTA() {
    return (
        <section
            id="contato"
            className="relative overflow-hidden bg-[#F5F7FC] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
        >
            <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#202B52] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">

                {/* Background effects */}
                <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-[#536DFE]/20 blur-[110px]" />
                <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#B7A8FF]/20 blur-[110px]" />

                {/* Header */}
                <div className="relative z-10 mb-12 flex items-center justify-between">
                    <span className="text-[10px] font-bold tracking-[0.25em] text-[#B7A8FF] sm:text-xs">
                        NOVAS POSSIBILIDADES
                    </span>

                    <span className="text-[10px] font-medium tracking-[0.2em] text-white/50 sm:text-xs">
                        NOVA LANGUAGE SCHOOL
                    </span>
                </div>

                {/* Main composition */}
                <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1fr_1.15fr_1fr] lg:gap-8">

                    {/* Left image card */}
                    <div className="relative mx-auto w-full max-w-[280px] lg:mx-0 lg:rotate-[-4deg]">
                        <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/10 p-2 shadow-2xl">
                            <div className="relative overflow-hidden rounded-[1.25rem]">
                                <img
                                    src="https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=900&q=85"
                                    alt="Pessoa contemplando uma paisagem durante uma viagem"
                                    width={900}
                                    height={1200}
                                    loading="lazy"
                                    className="h-[280px] w-full object-cover transition duration-700 hover:scale-105 sm:h-[340px]"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-[#202B52]/70 via-transparent to-transparent" />

                                <div className="absolute bottom-5 left-5">
                                    <span className="text-[10px] font-bold tracking-[0.2em] text-white/70">
                                        DESCUBRA
                                    </span>
                                    <p className="mt-1 text-xl font-semibold text-white">
                                        Novos lugares.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="absolute -right-4 -top-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#B7A8FF] text-[#202B52] shadow-xl">
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                className="h-6 w-6"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                aria-hidden="true"
                            >
                                <path d="M12 3v18M3 12h18" />
                            </svg>
                        </div>
                    </div>

                    {/* Central content */}
                    <div className="mx-auto max-w-md text-center">
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#B7A8FF]/30 bg-[#B7A8FF]/10 px-4 py-2 text-[10px] font-bold tracking-[0.2em] text-[#B7A8FF]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#B7A8FF]" />
                            SEU MUNDO, SEM LIMITES
                        </span>

                        <h2 className="mt-7 text-3xl font-semibold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
                            Existe um mundo inteiro{" "}
                            <span className="text-[#B7A8FF]">
                                esperando por você.
                            </span>
                        </h2>

                        <p className="mx-auto mt-5 max-w-sm text-sm leading-7 text-white/65 sm:text-base">
                            Dê o primeiro passo para descobrir novas
                            experiências, conhecer culturas e ampliar
                            seus horizontes através de um idioma.
                        </p>

                        <div className="mt-8 flex flex-col items-center gap-4">
                            <Link
                                href="/#contato-formulario"
                                className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#536DFE] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-[#536DFE]/25 transition hover:-translate-y-1 hover:bg-[#647BFF]"
                            >
                                Começar minha jornada

                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    aria-hidden="true"
                                >
                                    <path d="M5 12h14M13 6l6 6-6 6" />
                                </svg>
                            </Link>

                            <span className="text-xs text-white/40">
                                Seu próximo capítulo começa com uma conversa.
                            </span>
                        </div>
                    </div>

                    {/* Right image card */}
                    <div className="relative mx-auto w-full max-w-[280px] lg:mx-0 lg:rotate-[4deg]">
                        <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/10 p-2 shadow-2xl">
                            <div className="relative overflow-hidden rounded-[1.25rem]">
                                <img
                                    src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=85"
                                    alt="Grupo de amigos compartilhando um momento juntos"
                                    width={900}
                                    height={1200}
                                    loading="lazy"
                                    className="h-[280px] w-full object-cover transition duration-700 hover:scale-105 sm:h-[340px]"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-[#202B52]/70 via-transparent to-transparent" />

                                <div className="absolute bottom-5 left-5">
                                    <span className="text-[10px] font-bold tracking-[0.2em] text-white/70">
                                        CONECTE-SE
                                    </span>
                                    <p className="mt-1 text-xl font-semibold text-white">
                                        Novas conexões.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="absolute -bottom-4 -left-4 rounded-2xl border border-white/10 bg-[#536DFE] px-4 py-3 shadow-xl">
                            <span className="text-xs font-semibold text-white">
                                Infinitas possibilidades.
                            </span>
                        </div>
                    </div>
                </div>

                {/* Footer line */}
                <div className="relative z-10 mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
                    <span className="text-[10px] font-medium tracking-[0.2em] text-white/40">
                        UM IDIOMA DE CADA VEZ.
                    </span>

                    <span className="text-[10px] font-medium tracking-[0.2em] text-[#B7A8FF]">
                        UM MUNDO DE POSSIBILIDADES.
                    </span>
                </div>
            </div>
        </section>
    );
}
