
export default function Contact() {
    return (
        <section
            id="contato-formulario"
            className="relative overflow-hidden bg-[#F5F7FC] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
        >
            <div className="mx-auto max-w-7xl">

                {/* Section heading */}
                <div className="mb-14 max-w-2xl">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#536DFE]/15 bg-[#536DFE]/5 px-4 py-2 text-[10px] font-bold tracking-[0.2em] text-[#536DFE]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#536DFE]" />
                        VAMOS CONVERSAR
                    </span>

                    <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-tight text-[#202B52] sm:text-4xl lg:text-5xl">
                        Toda grande jornada começa com uma{" "}
                        <span className="text-[#536DFE]">conversa.</span>
                    </h2>

                    <p className="mt-5 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
                        Conte um pouco sobre seus objetivos. Vamos ajudar você
                        a encontrar o melhor caminho para começar a aprender
                        um novo idioma.
                    </p>
                </div>

                {/* Main content */}
                <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">

                    {/* Contact form */}
                    <div className="rounded-[2rem] border border-[#202B52]/5 bg-white p-6 shadow-[0_20px_60px_rgba(32,43,82,0.05)] sm:p-9">

                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-[#202B52]">
                                Como podemos ajudar?
                            </h3>

                            <p className="mt-2 text-sm text-slate-400">
                                Preencha seus dados e vamos entrar em contato.
                            </p>
                        </div>

                        <form className="space-y-5">

                            {/* Name */}
                            <div>
                                <label
                                    htmlFor="name"
                                    className="mb-2 block text-sm font-medium text-[#202B52]"
                                >
                                    Seu nome
                                </label>

                                <input
                                    id="name"
                                    type="text"
                                    placeholder="Como podemos chamar você?"
                                    className="w-full rounded-xl border border-slate-200 bg-[#F8F9FC] px-4 py-3.5 text-sm text-[#202B52] outline-none transition placeholder:text-slate-400 focus:border-[#536DFE] focus:bg-white focus:ring-4 focus:ring-[#536DFE]/10"
                                />
                            </div>

                            {/* Email and phone */}
                            <div className="grid gap-5 sm:grid-cols-2">

                                <div>
                                    <label
                                        htmlFor="email"
                                        className="mb-2 block text-sm font-medium text-[#202B52]"
                                    >
                                        E-mail
                                    </label>

                                    <input
                                        id="email"
                                        type="email"
                                        placeholder="seu@email.com"
                                        className="w-full rounded-xl border border-slate-200 bg-[#F8F9FC] px-4 py-3.5 text-sm text-[#202B52] outline-none transition placeholder:text-slate-400 focus:border-[#536DFE] focus:bg-white focus:ring-4 focus:ring-[#536DFE]/10"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="phone"
                                        className="mb-2 block text-sm font-medium text-[#202B52]"
                                    >
                                        Telefone
                                    </label>

                                    <input
                                        id="phone"
                                        type="tel"
                                        placeholder="(00) 00000-0000"
                                        className="w-full rounded-xl border border-slate-200 bg-[#F8F9FC] px-4 py-3.5 text-sm text-[#202B52] outline-none transition placeholder:text-slate-400 focus:border-[#536DFE] focus:bg-white focus:ring-4 focus:ring-[#536DFE]/10"
                                    />
                                </div>
                            </div>

                            {/* Language */}
                            <div>
                                <label
                                    htmlFor="language"
                                    className="mb-2 block text-sm font-medium text-[#202B52]"
                                >
                                    Qual idioma deseja aprender?
                                </label>

                                <select
                                    id="language"
                                    defaultValue=""
                                    className="w-full appearance-none rounded-xl border border-slate-200 bg-[#F8F9FC] px-4 py-3.5 text-sm text-slate-500 outline-none transition focus:border-[#536DFE] focus:bg-white focus:ring-4 focus:ring-[#536DFE]/10"
                                >
                                    <option value="" disabled>
                                        Selecione um idioma
                                    </option>
                                    <option value="ingles">Inglês</option>
                                    <option value="frances">Francês</option>
                                    <option value="outro">Outro idioma</option>
                                    <option value="nao-sei">Ainda não decidi</option>
                                </select>
                            </div>

                            {/* Message */}
                            <div>
                                <label
                                    htmlFor="message"
                                    className="mb-2 block text-sm font-medium text-[#202B52]"
                                >
                                    Conte um pouco sobre seus objetivos
                                </label>

                                <textarea
                                    id="message"
                                    rows={4}
                                    placeholder="O que você gostaria de alcançar aprendendo um novo idioma?"
                                    className="w-full resize-none rounded-xl border border-slate-200 bg-[#F8F9FC] px-4 py-3.5 text-sm text-[#202B52] outline-none transition placeholder:text-slate-400 focus:border-[#536DFE] focus:bg-white focus:ring-4 focus:ring-[#536DFE]/10"
                                />
                            </div>

                            {/* Submit */}
                            <button
                                type="button"
                                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#536DFE] px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-[#536DFE]/20 transition hover:-translate-y-0.5 hover:bg-[#435CEB]"
                            >
                                Enviar mensagem

                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                >
                                    <path d="M5 12h14M13 6l6 6-6 6" />
                                </svg>
                            </button>

                            <p className="text-center text-xs leading-5 text-slate-400">
                                Seus dados serão utilizados apenas para
                                responder ao seu contato.
                            </p>
                        </form>
                    </div>

                    {/* Contact information */}
                    <div className="relative flex flex-col justify-between overflow-hidden rounded-[2rem] bg-[#202B52] p-7 sm:p-9">

                        {/* Background effects */}
                        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#536DFE]/30 blur-[90px]" />

                        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#B7A8FF]/20 blur-[90px]" />

                        <div className="relative z-10">
                            <span className="text-[10px] font-bold tracking-[0.25em] text-[#B7A8FF]">
                                WE ARE HERE FOR YOU
                            </span>

                            <h3 className="mt-5 max-w-sm text-3xl font-semibold leading-tight text-white sm:text-4xl">
                                Seu próximo passo começa com uma boa conversa.
                            </h3>

                            <p className="mt-5 max-w-sm text-sm leading-7 text-white/60">
                                Quer conhecer nossa metodologia, tirar dúvidas
                                ou entender como funcionam nossas aulas?
                                Estamos aqui para ajudar.
                            </p>
                        </div>

                        {/* Decorative visual */}
                        <div className="relative z-10 my-12 flex min-h-[210px] items-center justify-center">

                            <div className="absolute h-52 w-52 rounded-full border border-white/10" />
                            <div className="absolute h-40 w-40 rounded-full border border-[#B7A8FF]/20" />
                            <div className="absolute h-28 w-28 rounded-full border border-[#536DFE]/40" />

                            <div className="relative flex h-24 w-24 items-center justify-center rounded-[2rem] bg-gradient-to-br from-[#536DFE] to-[#B7A8FF] shadow-[0_0_60px_rgba(83,109,254,0.35)]">
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    className="h-11 w-11 text-white"
                                    stroke="currentColor"
                                    strokeWidth="1.4"
                                >
                                    <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 8.4 8.4 0 0 1-4-.9L3 21l1.9-5.5a8.4 8.4 0 0 1-.9-4A8.5 8.5 0 0 1 12.5 3h.5a8.5 8.5 0 0 1 8 8v.5Z" />
                                    <path d="M8 12h.01M12 12h.01M16 12h.01" strokeWidth="2.5" strokeLinecap="round" />
                                </svg>
                            </div>

                            <div className="absolute right-5 top-3 rounded-xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-md">
                                <span className="text-xs font-semibold text-white">
                                    Let's talk!
                                </span>
                            </div>

                            <div className="absolute bottom-3 left-4 rounded-xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-md">
                                <span className="text-xs font-semibold text-[#B7A8FF]">
                                    Estamos aqui.
                                </span>
                            </div>
                        </div>

                        {/* Bottom information */}
                        <div className="relative z-10 border-t border-white/10 pt-6">
                            <p className="text-xs font-medium tracking-[0.15em] text-white/40">
                                UMA NOVA JORNADA COMEÇA COM VOCÊ.
                            </p>

                            <p className="mt-2 text-sm text-white/80">
                                Aprenda. Conecte-se. Descubra.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
