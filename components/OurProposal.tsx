
import Link from "next/link";

export default function OurProposal() {
    return (
        <section className="relative overflow-hidden bg-[#202B52] px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
            {/* Background decoration */}
            <div className="pointer-events-none absolute -right-32 -top-32 h-[450px] w-[450px] rounded-full border border-white/[0.06]" />
            <div className="pointer-events-none absolute -right-16 -top-16 h-[320px] w-[320px] rounded-full border border-white/[0.06]" />
            <div className="pointer-events-none absolute -bottom-40 -left-32 h-[450px] w-[450px] rounded-full bg-[#536DFE]/15 blur-[100px]" />

            <div className="relative mx-auto max-w-7xl">
                <div className="grid items-center gap-16 lg:grid-cols-[1fr_0.8fr] lg:gap-24">

                    {/* Main text */}
                    <div>
                        <div className="mb-9 flex items-center gap-3">
                            <span className="h-px w-10 bg-[#B7A8FF]" />
                            <span className="text-[11px] font-bold tracking-[0.2em] text-[#B7A8FF]">
                                APRENDER É IR ALÉM
                            </span>
                        </div>

                        <h2 className="max-w-3xl text-4xl font-semibold leading-[1.13] tracking-[-0.055em] text-white sm:text-5xl lg:text-[64px]">
                            Um novo idioma.
                            <br />
                            <span className="text-[#B7A8FF]">
                                Novas formas
                            </span>
                            <br />
                            de enxergar o mundo.
                        </h2>

                        <p className="mt-8 max-w-lg text-base leading-8 text-[#C1C9DF] sm:text-lg">
                            Cada conversa abre uma possibilidade.
                            Cada aprendizado aproxima você de novas
                            experiências, culturas e oportunidades.
                        </p>

                        <Link
                            href="/#idiomas"
                            className="group mt-10 inline-flex items-center gap-4 text-sm font-semibold text-white transition-colors hover:text-[#B7A8FF]"
                        >
                            Descubra novas possibilidades

                            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-all duration-300 group-hover:border-[#B7A8FF] group-hover:bg-[#B7A8FF] group-hover:text-[#202B52]">
                                <svg
                                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M7 17 17 7M7 7h10v10" />
                                </svg>
                            </span>
                        </Link>
                    </div>

                    {/* Visual composition */}
                    <div className="relative mx-auto flex aspect-square w-full max-w-[440px] items-center justify-center">

                        {/* Outer circles */}
                        <div className="absolute inset-0 rounded-full border border-white/[0.08]" />
                        <div className="absolute inset-[9%] rounded-full border border-white/[0.08]" />
                        <div className="absolute inset-[19%] rounded-full border border-white/[0.08]" />

                        {/* Glow */}
                        <div className="absolute h-[65%] w-[65%] rounded-full bg-[#536DFE]/20 blur-[70px]" />

                        {/* Central shape */}
                        <div className="relative flex h-[52%] w-[52%] rotate-[-12deg] items-center justify-center rounded-[38px] border border-white/20 bg-gradient-to-br from-[#536DFE] to-[#8069D8] shadow-2xl shadow-[#536DFE]/30">
                            <div className="absolute inset-3 rounded-[28px] border border-white/20" />

                            <svg
                                className="h-20 w-20 rotate-[12deg] text-white sm:h-24 sm:w-24"
                                viewBox="0 0 100 100"
                                fill="none"
                            >
                                <circle
                                    cx="50"
                                    cy="50"
                                    r="35"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    opacity="0.6"
                                />
                                <path
                                    d="M15 50h70M50 15v70"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    opacity="0.6"
                                />
                                <ellipse
                                    cx="50"
                                    cy="50"
                                    rx="16"
                                    ry="35"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                />
                                <path
                                    d="M20 35h60M20 65h60"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    opacity="0.6"
                                />
                            </svg>
                        </div>

                        {/* Floating labels */}
                        <div className="absolute right-0 top-[16%] rounded-full border border-white/15 bg-[#29365F]/90 px-4 py-2.5 shadow-xl backdrop-blur-xl">
                            <span className="text-xs font-semibold text-white">
                                Culturas
                            </span>
                        </div>

                        <div className="absolute bottom-[17%] left-0 rounded-full border border-white/15 bg-[#29365F]/90 px-4 py-2.5 shadow-xl backdrop-blur-xl">
                            <span className="text-xs font-semibold text-white">
                                Conexões
                            </span>
                        </div>

                        <div className="absolute bottom-[5%] right-[15%] rounded-full border border-white/15 bg-[#29365F]/90 px-4 py-2.5 shadow-xl backdrop-blur-xl">
                            <span className="text-xs font-semibold text-white">
                                Oportunidades
                            </span>
                        </div>

                        {/* Decorative dots */}
                        <div className="absolute left-[12%] top-[12%] h-2 w-2 rounded-full bg-[#B7A8FF]" />
                        <div className="absolute right-[17%] bottom-[9%] h-3 w-3 rounded-full bg-[#536DFE]" />
                    </div>
                </div>

                {/* Bottom statement */}
                <div className="mt-20 flex flex-col gap-5 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs tracking-[0.12em] text-[#8996B9]">
                        MAIS DO QUE APRENDER. VIVER NOVAS EXPERIÊNCIAS.
                    </p>

                    <div className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#536DFE]" />
                        <span className="text-xs text-[#8996B9]">
                            Uma jornada que começa com você.
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}
