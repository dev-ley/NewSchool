
"use client";

import { useState, type FormEvent, type ChangeEvent } from "react";

const WHATSAPP_NUMBER = "5521971620952";

type FormData = {
  name: string;
  email: string;
  phone: string;
  language: string;
  message: string;
};

const initialForm: FormData = {
  name: "",
  email: "",
  phone: "",
  language: "",
  message: "",
};

function formatPhone(value: string) {
  const numbers = value.replace(/\D/g, "").slice(0, 11);

  if (numbers.length <= 2) {
    return numbers.length ? `(${numbers}` : "";
  }

  if (numbers.length <= 6) {
    return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`;
  }

  if (numbers.length <= 10) {
    return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 6)}-${numbers.slice(6)}`;
  }

  return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7)}`;
}

function ArrowIcon() {
  return (
    <svg
      className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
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

function CheckIcon() {
  return (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m5 12 4 4L19 6" />
    </svg>
  );
}

function NovaSymbol() {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      className="h-14 w-14"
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

export default function Contact() {
  const [formData, setFormData] = useState<FormData>(initialForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  function handleChange(
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: name === "phone" ? formatPhone(value) : value,
    }));

    setError("");
    setSuccess(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const phone = formData.phone.trim();
    const language = formData.language;
    const message = formData.message.trim();

    if (!name || !email || !phone || !language || !message) {
      setError("Preencha todos os campos para continuar.");
      setSuccess(false);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setError("Informe um endereço de e-mail válido.");
      setSuccess(false);
      return;
    }

    const phoneNumbers = phone.replace(/\D/g, "");

    if (phoneNumbers.length < 10 || phoneNumbers.length > 11) {
      setError("Informe um número de WhatsApp válido com DDD.");
      setSuccess(false);
      return;
    }

    const whatsappMessage = [
      "Olá! Tenho interesse em conhecer a NOVA Language School e agendar uma aula experimental.",
      "",
      "*Meus dados:*",
      `*Nome:* ${name}`,
      `*E-mail:* ${email}`,
      `*WhatsApp:* ${phone}`,
      `*Idioma de interesse:* ${language}`,
      "",
      "*O que gostaria de alcançar aprendendo um novo idioma?*",
      message,
    ].join("\n");

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    setSuccess(true);
    setError("");
  }

  return (
    <section
      id="contato-formulario"
      className="relative overflow-hidden bg-[#F5F7FC] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Cabeçalho */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#536DFE]/15 bg-[#536DFE]/5 px-4 py-2 text-xs font-bold tracking-[0.18em] text-[#536DFE]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#536DFE]" />
            VAMOS CONVERSAR
          </span>

          <h2 className="text-4xl font-semibold leading-tight tracking-tight text-[#202B52] sm:text-5xl lg:text-6xl">
            Toda grande jornada começa com uma{" "}
            <span className="text-[#536DFE]">conversa.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#202B52]/65 sm:text-lg">
            Conte um pouco sobre seus objetivos. Estamos aqui para ajudar você
            a dar o próximo passo na sua jornada com um novo idioma.
          </p>
        </div>

        {/* Conteúdo */}
        <div className="grid items-stretch gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Formulário */}
          <div className="rounded-[2rem] border border-[#202B52]/5 bg-white p-6 shadow-[0_20px_60px_rgba(32,43,82,0.06)] sm:p-10">
            <div className="mb-8">
              <h3 className="text-2xl font-semibold text-[#202B52]">
                Vamos começar?
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#202B52]/60">
                Preencha seus dados e nossa equipe dará continuidade ao
                atendimento pelo WhatsApp.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold text-[#202B52]"
                >
                  Nome completo
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Como podemos chamar você?"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-[#202B52]/10 bg-[#F5F7FC]/60 px-4 py-3.5 text-sm text-[#202B52] outline-none transition placeholder:text-[#202B52]/35 focus:border-[#536DFE] focus:bg-white focus:ring-4 focus:ring-[#536DFE]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-[#202B52]"
                >
                  E-mail
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="seu@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-[#202B52]/10 bg-[#F5F7FC]/60 px-4 py-3.5 text-sm text-[#202B52] outline-none transition placeholder:text-[#202B52]/35 focus:border-[#536DFE] focus:bg-white focus:ring-4 focus:ring-[#536DFE]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-semibold text-[#202B52]"
                >
                  WhatsApp
                </label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  placeholder="(00) 00000-0000"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-[#202B52]/10 bg-[#F5F7FC]/60 px-4 py-3.5 text-sm text-[#202B52] outline-none transition placeholder:text-[#202B52]/35 focus:border-[#536DFE] focus:bg-white focus:ring-4 focus:ring-[#536DFE]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="language"
                  className="mb-2 block text-sm font-semibold text-[#202B52]"
                >
                  Qual idioma você deseja aprender?
                </label>

                <select
                  id="language"
                  name="language"
                  value={formData.language}
                  onChange={handleChange}
                  required
                  className="w-full appearance-none rounded-xl border border-[#202B52]/10 bg-[#F5F7FC]/60 px-4 py-3.5 text-sm text-[#202B52] outline-none transition focus:border-[#536DFE] focus:bg-white focus:ring-4 focus:ring-[#536DFE]/10"
                >
                  <option value="" disabled>
                    Selecione um idioma
                  </option>
                  <option value="Inglês">Inglês</option>
                  <option value="Francês">Francês</option>
                  <option value="Outro">Outro</option>
                  <option value="Ainda não decidi">Ainda não decidi</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold text-[#202B52]"
                >
                  Conte um pouco sobre seus objetivos
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="O que você gostaria de alcançar aprendendo um novo idioma?"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full resize-none rounded-xl border border-[#202B52]/10 bg-[#F5F7FC]/60 px-4 py-3.5 text-sm text-[#202B52] outline-none transition placeholder:text-[#202B52]/35 focus:border-[#536DFE] focus:bg-white focus:ring-4 focus:ring-[#536DFE]/10"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  {error}
                </div>
              )}

              {success && (
                <div
                  role="status"
                  className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm leading-relaxed text-green-800"
                >
                  <strong className="block">Quase lá!</strong>
                  Sua conversa foi preparada no WhatsApp. Confirme o envio da
                  mensagem por lá para que possamos receber seu contato.
                </div>
              )}

              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#536DFE] px-6 py-4 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(83,109,254,0.2)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#425BEA] hover:shadow-[0_14px_30px_rgba(83,109,254,0.3)]"
              >
                Enviar mensagem
                <ArrowIcon />
              </button>

              <p className="text-center text-xs leading-relaxed text-[#202B52]/45">
                Seus dados serão utilizados apenas para responder ao seu
                contato. A mensagem será enviada após sua confirmação no
                WhatsApp.
              </p>
            </form>
          </div>

          {/* Painel visual NOVA */}
          <div className="relative isolate flex min-h-[560px] flex-col justify-between overflow-hidden rounded-[2rem] bg-[#202B52] p-8 sm:p-10 lg:p-12">
            {/* Elementos decorativos */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-28 -top-28 -z-10 h-96 w-96 rounded-full border border-white/[0.08]"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 -z-10 h-64 w-64 rounded-full border border-white/[0.08]"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 -left-32 -z-10 h-80 w-80 rounded-full bg-[#536DFE]/20 blur-3xl"
            />

            {/* Marca */}
            <div className="relative">
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-white/10 bg-white/[0.07] text-white">
                <NovaSymbol />
              </div>

              <p className="mt-6 text-xs font-bold tracking-[0.25em] text-[#B7A8FF]">
                NOVA LANGUAGE SCHOOL
              </p>

              <h3 className="mt-5 max-w-md text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
                Seu mundo pode ser{" "}
                <span className="text-[#B7A8FF]">maior.</span>
              </h3>

              <p className="mt-5 max-w-sm text-base leading-relaxed text-white/60">
                Um novo idioma abre portas, aproxima culturas e cria
                oportunidades que vão além das palavras.
              </p>
            </div>

            {/* Diferenciais */}
            <div className="relative mt-12 space-y-5">
              <div className="h-px w-full bg-white/10" />

              <p className="text-xs font-bold tracking-[0.18em] text-white/40">
                UMA EXPERIÊNCIA PENSADA PARA VOCÊ
              </p>

              <div className="space-y-4">
                {[
                  "Aulas individuais",
                  "Aprendizado personalizado",
                  "Acompanhamento próximo",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#536DFE]/20 text-[#B7A8FF]">
                      <CheckIcon />
                    </div>

                    <span className="text-sm font-medium text-white/85">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-5">
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Comece sua jornada
                    </p>
                    <p className="mt-1 text-xs text-white/45">
                      Estamos prontos para conhecer seus objetivos.
                    </p>
                  </div>

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#536DFE] text-white">
                    <ArrowIcon />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
