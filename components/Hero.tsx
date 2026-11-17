
import Link from "next/link";

export default function Hero() {
    return (
        <section className="relative isolate overflow-hidden px-5 pb-24 pt-20 sm:px-8 sm:pt-28 lg:px-12 lg:pb-32 lg:pt-28">
            {/* Background */}
            <div className="pointer-events-none absolute -right-40 top-0 -z-10 h-[550px] w-[550px] rounded-full bg-[#B7A8FF]/20 blur-[120px]" />
            <div className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-[400px] w-[400px] rounded-full bg-[#536DFE]/10 blur-[120px]" />

            <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
                {/* Text */}
                <div className="max-w-2xl">
                    <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#536DFE]/10 bg-white/80 px-4 py-2.5 shadow-sm shadow-[#202B52]/5 backdrop-blur">
                        <span className="h-2 w-2 rounded-full bg-[#536DFE]" />
                        <span className="text-[11px] font-bold tracking-[0.12em] text-[#536DFE]">
                            APRENDA NO SEU RITMO
                        </span>
                    </div>

                    <h1 className="text-5xl font-bold leading-[1.08] tracking-[-0.065em] text-[#202B52] sm:text-6xl lg:text-[72px]">
                        O idioma que
                        <br />
                        você quer falar.
                        <br />
                        <span className="relative inline-block text-[#536DFE]">
                            A confiança
                            <br />
                            para usar.
                            <svg
                                className="absolute -bottom-2 left-0 w-full"
                                viewBox="0 0 300 12"
                                fill="none"
                            >
                                <path
                                    d="M3 8C75 2 191 2 297 7"
                                    stroke="#B7A8FF"
                                    strokeWidth="5"
                                    strokeLinecap="round"
                                />
                            </svg>
                        </span>
                    </h1>

                    <p className="mt-8 max-w-lg text-base leading-8 text-[#77819B] sm:text-lg">
                        Descubra novas possibilidades através de um idioma.
                        Aprenda com aulas individuais, acompanhamento próximo
                        e uma experiência construída em torno dos seus objetivos.
                    </p>

                    {/* Buttons */}
                    <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                        <Link
                            href="/#contato"
                            className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#536DFE] px-8 py-4 text-sm font-semibold text-white shadow-xl shadow-[#536DFE]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#4258E8] hover:shadow-2xl hover:shadow-[#536DFE]/30"
                        >
                            Agendar aula experimental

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

                        <Link
                            href="/#idiomas"
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#DDE2F0] bg-white/80 px-8 py-4 text-sm font-semibold text-[#202B52] transition-all duration-300 hover:border-[#536DFE]/30 hover:bg-white"
                        >
                            Conhecer a escola

                            <svg
                                className="h-4 w-4"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="m9 18 6-6-6-6" />
                            </svg>
                        </Link>
                    </div>

                    {/* Benefits */}
                    <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-[#202B52]/10 pt-7">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF0FF] text-[#536DFE]">
                                <svg
                                    className="h-5 w-5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.7"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <circle cx="12" cy="8" r="4" />
                                    <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
                                </svg>
                            </div>

                            <div>
                                <p className="text-sm font-bold text-[#202B52]">
                                    Aulas individuais
                                </p>
                                <p className="mt-1 text-xs text-[#8992A8]">
                                    Atenção dedicada a você
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0EBFF] text-[#8069D8]">
                                <svg
                                    className="h-5 w-5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.7"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M12 3v18M3 12h18" />
                                    <circle cx="12" cy="12" r="9" />
                                </svg>
                            </div>

                            <div>
                                <p className="text-sm font-bold text-[#202B52]">
                                    Aprendizagem personalizada
                                </p>
                                <p className="mt-1 text-xs text-[#8992A8]">
                                    Foco nos seus objetivos
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Image composition */}
                <div className="relative mx-auto w-full max-w-[540px] lg:ml-auto">
                    <div className="absolute -right-8 -top-8 -z-10 h-40 w-40 rotate-12 rounded-[36px] border border-[#B7A8FF]/50 bg-[#B7A8FF]/10" />

                    {/* Main photo */}
                    <div className="relative aspect-[4/4.5] overflow-hidden rounded-[36px] bg-[#E4E8F7] shadow-2xl shadow-[#202B52]/10">
                        <img
                            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85"
                            alt="Pessoa estudando e explorando novas possibilidades de aprendizagem"
                            className="h-full w-full object-cover"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-[#202B52]/55 via-transparent to-transparent" />

                        <div className="absolute bottom-8 left-8 right-8">
                            <span className="inline-flex rounded-full border border-white/30 bg-white/15 px-4 py-2 text-[10px] font-bold tracking-[0.16em] text-white backdrop-blur-md">
                                LEARNING WITHOUT LIMITS
                            </span>

                            <p className="mt-4 max-w-xs text-2xl font-bold leading-tight text-white sm:text-3xl">
                                Cada novo idioma aproxima você de um mundo de possibilidades.
                            </p>
                        </div>
                    </div>

                    {/* Floating flags */}
                    <div className="absolute -left-6 top-10 hidden items-center gap-3 rounded-2xl border border-white/80 bg-white/95 px-4 py-3 shadow-xl shadow-[#202B52]/10 backdrop-blur-xl sm:flex">
                        <div className="flex -space-x-2">
                            <img
                                src="https://flagcdn.com/w80/gb.png"
                                alt="Bandeira do Reino Unido"
                                className="h-11 w-11 rounded-full border-[3px] border-white object-cover shadow-sm"
                            />

                            <img
                                src="https://flagcdn.com/w80/fr.png"
                                alt="Bandeira da França"
                                className="h-11 w-11 rounded-full border-[3px] border-white object-cover shadow-sm"
                            />
                        </div>

                        <div>
                            <p className="text-xs font-bold text-[#202B52]">
                                Novas culturas
                            </p>
                            <p className="mt-1 text-[10px] text-[#8992A8]">
                                Novas possibilidades
                            </p>
                        </div>
                    </div>

                    {/* Bottom floating card */}
                    <div className="absolute -bottom-7 right-5 hidden items-center gap-3 rounded-2xl border border-white/80 bg-white/95 px-5 py-4 shadow-xl shadow-[#202B52]/10 backdrop-blur-xl sm:flex sm:right-8">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#536DFE] text-white">
                            <svg
                                className="h-5 w-5"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M12 3 14.5 9.5 21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z" />
                            </svg>
                        </div>

                        <div>
                            <p className="text-sm font-bold text-[#202B52]">
                                Uma jornada única
                            </p>
                            <p className="mt-1 text-xs text-[#8992A8]">
                                No seu ritmo e do seu jeito
                            </p>
                        </div>
                    </div>

                    {/* Decorative dots */}
                    <div className="absolute -bottom-10 -left-10 -z-10 grid grid-cols-5 gap-2 opacity-50">
                        {Array.from({ length: 25 }).map((_, index) => (
                            <span
                                key={index}
                                className="h-1.5 w-1.5 rounded-full bg-[#536DFE]"
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
