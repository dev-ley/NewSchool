
import Link from "next/link";

const benefits = [
    {
        number: "01",
        title: "Aulas individuais",
        description:
            "Atenção dedicada para que você aprenda com liberdade, confiança e no seu próprio ritmo.",
    },
    {
        number: "02",
        title: "Acompanhamento próximo",
        description:
            "Você não aprende sozinho. Nosso trabalho é acompanhar sua evolução em cada etapa.",
    },
    {
        number: "03",
        title: "Aprendizado personalizado",
        description:
            "As aulas são planejadas considerando seus objetivos, interesses e necessidades.",
    },
    {
        number: "04",
        title: "Conexão humana",
        description:
            "Aprenda com professores que valorizam a conversa, a troca de experiências e o seu desenvolvimento.",
    },
];

export default function Experience() {
    return (
        <section
            id="metodologia"
            className="relative overflow-hidden bg-white px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
        >
            <div className="pointer-events-none absolute -left-48 top-24 h-96 w-96 rounded-full bg-[#B7A8FF]/10 blur-3xl" />

            <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
                {/* Content */}
                <div>
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#536DFE]/15 bg-[#F5F7FC] px-4 py-2">
                        <span className="h-2 w-2 rounded-full bg-[#536DFE]" />
                        <span className="text-[10px] font-bold tracking-[0.18em] text-[#536DFE]">
                            A SUA EXPERIÊNCIA
                        </span>
                    </div>

                    <h2 className="max-w-xl text-4xl font-semibold leading-[1.12] tracking-tight text-[#202B52] sm:text-5xl lg:text-6xl">
                        Aprender um idioma é uma jornada{" "}
                        <span className="text-[#536DFE]">
                            que fazemos juntos.
                        </span>
                    </h2>

                    <p className="mt-7 max-w-lg text-sm leading-8 text-[#66708B] sm:text-base">
                        Acreditamos que aprender uma nova língua vai além
                        de memorizar palavras. Por isso, oferecemos uma
                        experiência próxima, personalizada e construída
                        para acompanhar sua evolução.
                    </p>

                    {/* Benefits */}
                    <div className="mt-12 space-y-7">
                        {benefits.map((benefit) => (
                            <div
                                key={benefit.number}
                                className="group flex gap-5"
                            >
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F0F2FF] text-xs font-bold text-[#536DFE] transition-colors duration-300 group-hover:bg-[#536DFE] group-hover:text-white">
                                    {benefit.number}
                                </div>

                                <div className="border-b border-[#202B52]/10 pb-6">
                                    <h3 className="text-base font-semibold text-[#202B52] sm:text-lg">
                                        {benefit.title}
                                    </h3>

                                    <p className="mt-2 max-w-md text-sm leading-7 text-[#8991A8]">
                                        {benefit.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <Link
                        href="/#contato-formulario"
                        className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#536DFE] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-[#536DFE]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#4059E8]"
                    >
                        Conheça nossa proposta
                        <span aria-hidden="true">→</span>
                    </Link>
                </div>

                {/* Visual */}
                <div className="relative mx-auto w-full max-w-xl lg:ml-auto">
                    <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full border border-[#B7A8FF]/30" />
                    <div className="absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-[#536DFE]/10 blur-3xl" />

                    <div className="relative overflow-hidden rounded-[2rem] bg-[#E8ECF8] shadow-2xl shadow-[#202B52]/10">
                        <img
                            src="https://images.openai.com/static-rsc-4/KONtyZEDgZUB9Yzp3ZBxyAQ2XUPOTEgZnAP6_qUQO7Fi1e_3jmgipLLHlkyl6jRMTx3Y8dP9IBWBeZb6hwdQTkbmo1AmrUFr3_bYFtb6DGGGhpCjGlIFHa3-RylxihjS31hKJ4dPcu48PNATCf5hrViXrn4iWJTaCM1Mz934UGyglGcFOWpbzIereT7nyk6j?purpose=fullsize"
                            alt="Aula online com interação entre professor e aluno"
                            width={1200}
                            height={900}
                            loading="lazy"
                            className="h-[480px] w-full object-cover sm:h-[580px]"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-[#202B52]/65 via-transparent to-[#202B52]/5" />

                        <div className="absolute bottom-8 left-8 right-8">
                            <span className="text-[10px] font-bold tracking-[0.2em] text-white/75">
                                MAIS DO QUE AULAS
                            </span>

                            <p className="mt-3 max-w-sm text-2xl font-semibold leading-snug text-white sm:text-3xl">
                                Pessoas que ensinam. Pessoas que transformam.
                            </p>
                        </div>
                    </div>

                    {/* No seu ritmo */}
                    <div className="absolute -left-5 top-12 hidden max-w-[210px] items-center gap-3 rounded-2xl border border-white/80 bg-white/95 p-4 shadow-xl shadow-[#202B52]/10 backdrop-blur-xl sm:flex lg:-left-12">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF0FF] text-[#536DFE]">
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                className="h-5 w-5"
                                aria-hidden="true"
                            >
                                <circle cx="12" cy="12" r="9" />
                                <path
                                    d="M12 7v5l3 2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </div>

                        <div>
                            <p className="text-xs font-bold text-[#202B52]">
                                No seu ritmo
                            </p>
                            <p className="mt-1 text-[10px] text-[#8991A8]">
                                Uma jornada personalizada
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
