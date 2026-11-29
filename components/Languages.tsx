
import Link from "next/link";

const languages = [
    {
        name: "Inglês",
        subtitle: "O idioma das conexões globais.",
        description:
            "Amplie seus horizontes, explore novas oportunidades e desenvolva confiança para se comunicar em diferentes situações.",
        image:
            "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=85",
        imageAlt: "Big Ben e Parlamento de Londres",
        number: "01",
        tag: "CONEXÕES GLOBAIS",
        accent: "from-[#536DFE]/70 to-[#202B52]/10",
    },
    {
        name: "Francês",
        subtitle: "Uma língua, novas perspectivas.",
        description:
            "Conheça novas culturas, amplie suas possibilidades de comunicação e descubra tudo o que o francês pode proporcionar.",
        image:
            "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=85",
        imageAlt: "Torre Eiffel em Paris",
        number: "02",
        tag: "CULTURA E EXPRESSÃO",
        accent: "from-[#B7A8FF]/60 to-[#202B52]/10",
    },
];

export default function Languages() {
    return (
        <section
            id="idiomas"
            className="relative overflow-hidden bg-[#F5F7FC] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
        >
            <div className="mx-auto max-w-7xl">

                {/* Section heading */}
                <div className="mb-14 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
                    <div className="max-w-2xl">
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#536DFE]/15 bg-white px-4 py-2">
                            <span className="h-2 w-2 rounded-full bg-[#536DFE]" />

                            <span className="text-[10px] font-bold tracking-[0.18em] text-[#536DFE]">
                                DESCUBRA NOVOS IDIOMAS
                            </span>
                        </div>

                        <h2 className="text-4xl font-semibold leading-[1.12] tracking-tight text-[#202B52] sm:text-5xl lg:text-6xl">
                            Um mundo de possibilidades{" "}
                            <span className="text-[#536DFE]">
                                começa com um idioma.
                            </span>
                        </h2>
                    </div>

                    <p className="max-w-sm text-sm leading-7 text-[#66708B] sm:text-base">
                        Cada idioma oferece uma nova maneira de se comunicar,
                        conhecer culturas e explorar oportunidades.
                        Descubra qual combina com seus objetivos.
                    </p>
                </div>

                {/* Language cards */}
                <div className="grid gap-7 lg:grid-cols-2">
                    {languages.map((language) => (
                        <article
                            key={language.number}
                            className="group relative overflow-hidden rounded-[2rem] bg-white shadow-[0_15px_50px_rgba(32,43,82,0.06)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_25px_60px_rgba(32,43,82,0.12)]"
                        >
                            {/* Image */}
                            <div className="relative h-[280px] overflow-hidden sm:h-[340px]">
                                <img
                                    src={language.image}
                                    alt={language.imageAlt}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />

                                <div
                                    className={`absolute inset-0 bg-gradient-to-t ${language.accent} via-transparent to-[#202B52]/10`}
                                />

                                <div className="absolute left-6 top-6 rounded-full border border-white/30 bg-white/15 px-4 py-2 backdrop-blur-md">
                                    <span className="text-[10px] font-semibold tracking-[0.16em] text-white">
                                        {language.tag}
                                    </span>
                                </div>

                                <span className="absolute bottom-5 right-6 text-5xl font-light tracking-tight text-white/80">
                                    {language.number}
                                </span>
                            </div>

                            {/* Content */}
                            <div className="p-7 sm:p-9">
                                <div className="mb-5">
                                    <h3 className="text-3xl font-semibold tracking-tight text-[#202B52] sm:text-4xl">
                                        {language.name}
                                    </h3>

                                    <p className="mt-2 text-sm font-medium text-[#536DFE]">
                                        {language.subtitle}
                                    </p>
                                </div>

                                <p className="max-w-md text-sm leading-7 text-[#66708B] sm:text-base">
                                    {language.description}
                                </p>

                                <div className="mt-8 flex items-center justify-between border-t border-[#202B52]/10 pt-6">
                                    <span className="text-xs font-medium text-[#8991A8]">
                                        Aulas individuais
                                    </span>

                                    <Link
                                        href="/#contato-formulario"
                                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#536DFE] transition-all hover:gap-3"
                                    >
                                        Quero aprender

                                        <span aria-hidden="true">↗</span>
                                    </Link>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                {/* Bottom message */}
                <div className="relative mt-14 flex flex-col items-center justify-between gap-6 overflow-hidden rounded-3xl border border-[#536DFE]/10 bg-white px-7 py-8 text-center sm:flex-row sm:text-left sm:px-10">
                    <div className="absolute -right-10 -top-20 h-40 w-40 rounded-full bg-[#B7A8FF]/15 blur-3xl" />

                    <div className="relative">
                        <p className="text-lg font-semibold text-[#202B52]">
                            Ainda não sabe por onde começar?
                        </p>

                        <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#8991A8]">
                            Converse com a gente e descubra qual idioma
                            faz mais sentido para seus planos.
                        </p>
                    </div>

                    <Link
                        href="/#contato-formulario"
                        className="relative inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#536DFE] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#536DFE]/20 transition-all hover:-translate-y-0.5 hover:bg-[#4059E8]"
                    >
                        Falar com a NOVA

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
                    </Link>
                </div>
            </div>
        </section>
    );
}
