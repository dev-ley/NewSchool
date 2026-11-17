
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  CalendarDays,
  GraduationCap,
  BookOpen,
  CreditCard,
  FileText,
  Save,
  X,
  CheckCircle2,
  Languages,
  UserRound,
  CircleDollarSign,
} from "lucide-react";

import { studentsService } from "@/services/students.service";
import type { CreateStudentData } from "@/types/student";

type StudentForm = {
  name: string;
  birthDate: string;
  cpf: string;
  email: string;
  phone: string;
  whatsapp: string;
  language: string;
  level: string;
  teacher: string;
  plan: string;
  frequency: string;
  startDate: string;
  monthlyPrice: string;
  observations: string;
};

const initialForm: StudentForm = {
  name: "",
  birthDate: "",
  cpf: "",
  email: "",
  phone: "",
  whatsapp: "",
  language: "",
  level: "",
  teacher: "",
  plan: "",
  frequency: "2",
  startDate: "",
  monthlyPrice: "270",
  observations: "",
};

type FormErrors = Partial<Record<keyof StudentForm, string>>;

export default function NewStudentPage() {
  const router = useRouter();

  const [form, setForm] = useState<StudentForm>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [success, setSuccess] = useState(false);
  const [saving, setSaving] = useState(false);

  function updateField(field: keyof StudentForm, value: string) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    setErrors((current) => ({
      ...current,
      [field]: "",
    }));

    setSuccess(false);
  }

  function validateForm() {
    const newErrors: FormErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Informe o nome completo.";
    }

    if (!form.email.trim()) {
      newErrors.email = "Informe o e-mail.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Informe um e-mail válido.";
    }

    if (!form.phone.trim()) {
      newErrors.phone = "Informe o telefone.";
    }

    if (!form.language) {
      newErrors.language = "Selecione um idioma.";
    }

    if (!form.level) {
      newErrors.level = "Selecione o nível.";
    }

    if (!form.teacher) {
      newErrors.teacher = "Selecione um professor.";
    }

    if (!form.plan) {
      newErrors.plan = "Selecione um plano.";
    }

    if (!form.startDate) {
      newErrors.startDate = "Informe a data de início.";
    }

    const price = Number(form.monthlyPrice);

    if (!form.monthlyPrice || !Number.isFinite(price) || price <= 0) {
      newErrors.monthlyPrice = "Informe um valor mensal válido.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!validateForm()) {
      setSuccess(false);
      return;
    }

    setSaving(true);

    try {
      const studentData: CreateStudentData = {
        name: form.name.trim(),
        birthDate: form.birthDate,
        cpf: form.cpf.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim(),
        whatsapp: form.whatsapp.trim(),
        language: form.language,
        level: form.level,
        teacher: form.teacher,
        plan: form.plan,
        weeklyFrequency: Number(form.frequency),
        startDate: form.startDate,
        monthlyPrice: Number(form.monthlyPrice),
        observations: form.observations.trim(),
      };

      studentsService.create(studentData);

      setSuccess(true);

      router.push("/admin/alunos");
      router.refresh();
    } catch (error) {
      console.error("Erro ao cadastrar aluno:", error);
      alert("Não foi possível cadastrar o aluno. Tente novamente.");
    } finally {
      setSaving(false);
    }
  }

  function handleReset() {
    setForm(initialForm);
    setErrors({});
    setSuccess(false);
  }

  return (
    <div className="min-h-screen bg-[#f7f8fc] p-5 text-[#17213f] sm:p-8">
      <div className="mb-6 flex items-center gap-2 text-xs text-[#929bb0]">
        <Link href="/admin" className="transition hover:text-[#5948e8]">
          Administração
        </Link>
        <span>/</span>
        <Link
          href="/admin/alunos"
          className="transition hover:text-[#5948e8]"
        >
          Alunos
        </Link>
        <span>/</span>
        <span className="font-medium text-[#5948e8]">Novo aluno</span>
      </div>

      <section className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <Link
            href="/admin/alunos"
            className="mb-4 inline-flex items-center gap-2 text-xs font-medium text-[#68718a] transition hover:text-[#5948e8]"
          >
            <ArrowLeft size={15} />
            Voltar para alunos
          </Link>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Cadastrar aluno
          </h1>

          <p className="mt-2 text-sm text-[#68718a]">
            Preencha as informações para cadastrar um novo aluno na escola.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-[#e7e9f1] bg-white px-4 py-3 text-xs text-[#68718a]">
          <UserRound size={16} className="text-[#5948e8]" />
          Novo cadastro
        </div>
      </section>

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid items-start gap-6 xl:grid-cols-[1fr_300px]">
          <div className="space-y-6">
            <FormSection
              icon={User}
              title="Dados pessoais"
              description="Informações básicas de identificação do aluno."
              number="01"
            >
              <div className="grid gap-5 md:grid-cols-2">
                <FormField
                  label="Nome completo"
                  required
                  error={errors.name}
                  className="md:col-span-2"
                >
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    placeholder="Ex.: Maria Oliveira"
                    className={inputClass(errors.name)}
                  />
                </FormField>

                <FormField label="Data de nascimento">
                  <div className="relative">
                    <CalendarDays
                      size={17}
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#929bb0]"
                    />
                    <input
                      type="date"
                      value={form.birthDate}
                      onChange={(e) =>
                        updateField("birthDate", e.target.value)
                      }
                      className={`${inputClass()} pl-10`}
                    />
                  </div>
                </FormField>

                <FormField label="CPF">
                  <input
                    type="text"
                    value={form.cpf}
                    onChange={(e) => updateField("cpf", e.target.value)}
                    placeholder="000.000.000-00"
                    maxLength={14}
                    className={inputClass()}
                  />
                </FormField>
              </div>
            </FormSection>

            <FormSection
              icon={Phone}
              title="Informações de contato"
              description="Como podemos entrar em contato com o aluno."
              number="02"
            >
              <div className="grid gap-5 md:grid-cols-2">
                <FormField label="E-mail" required error={errors.email}>
                  <div className="relative">
                    <Mail
                      size={16}
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#929bb0]"
                    />
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      placeholder="aluno@email.com"
                      className={`${inputClass(errors.email)} pl-10`}
                    />
                  </div>
                </FormField>

                <FormField label="Telefone" required error={errors.phone}>
                  <div className="relative">
                    <Phone
                      size={16}
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#929bb0]"
                    />
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      placeholder="(21) 99999-9999"
                      className={`${inputClass(errors.phone)} pl-10`}
                    />
                  </div>
                </FormField>

                <FormField label="WhatsApp">
                  <div className="relative">
                    <Phone
                      size={16}
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#929bb0]"
                    />
                    <input
                      type="tel"
                      value={form.whatsapp}
                      onChange={(e) =>
                        updateField("whatsapp", e.target.value)
                      }
                      placeholder="(21) 99999-9999"
                      className={`${inputClass()} pl-10`}
                    />
                  </div>
                </FormField>
              </div>
            </FormSection>

            <FormSection
              icon={GraduationCap}
              title="Informações acadêmicas"
              description="Defina o idioma, nível e professor responsável."
              number="03"
            >
              <div className="grid gap-5 md:grid-cols-2">
                <FormField
                  label="Idioma"
                  required
                  error={errors.language}
                >
                  <select
                    value={form.language}
                    onChange={(e) =>
                      updateField("language", e.target.value)
                    }
                    className={inputClass(errors.language)}
                  >
                    <option value="">Selecione um idioma</option>
                    <option value="Inglês">Inglês</option>
                    <option value="Francês">Francês</option>
                    <option value="Espanhol">Espanhol</option>
                    <option value="Alemão">Alemão</option>
                    <option value="Italiano">Italiano</option>
                    <option value="Português">Português</option>
                  </select>
                </FormField>

                <FormField label="Nível atual" required error={errors.level}>
                  <select
                    value={form.level}
                    onChange={(e) => updateField("level", e.target.value)}
                    className={inputClass(errors.level)}
                  >
                    <option value="">Selecione o nível</option>
                    <option value="Iniciante">Iniciante</option>
                    <option value="Básico">Básico</option>
                    <option value="Intermediário">Intermediário</option>
                    <option value="Avançado">Avançado</option>
                    <option value="Fluente">Fluente</option>
                  </select>
                </FormField>

                <FormField
                  label="Professor responsável"
                  required
                  error={errors.teacher}
                >
                  <select
                    value={form.teacher}
                    onChange={(e) => updateField("teacher", e.target.value)}
                    className={inputClass(errors.teacher)}
                  >
                    <option value="">Selecione um professor</option>
                    <option value="Ana Souza">Ana Souza</option>
                    <option value="Professor a definir">
                      A definir
                    </option>
                  </select>
                </FormField>
              </div>
            </FormSection>

            <FormSection
              icon={BookOpen}
              title="Informações da matrícula"
              description="Configure o plano e as condições das aulas."
              number="04"
            >
              <div className="grid gap-5 md:grid-cols-2">
                <FormField
                  label="Plano contratado"
                  required
                  error={errors.plan}
                >
                  <select
                    value={form.plan}
                    onChange={(e) => updateField("plan", e.target.value)}
                    className={inputClass(errors.plan)}
                  >
                    <option value="">Selecione um plano</option>
                    <option value="Individual - 2 aulas semanais">
                      Individual - 2 aulas semanais
                    </option>
                    <option value="Individual - 1 aula semanal">
                      Individual - 1 aula semanal
                    </option>
                    <option value="Personalizado">Personalizado</option>
                  </select>
                </FormField>

                <FormField label="Frequência semanal">
                  <select
                    value={form.frequency}
                    onChange={(e) =>
                      updateField("frequency", e.target.value)
                    }
                    className={inputClass()}
                  >
                    <option value="1">1 aula por semana</option>
                    <option value="2">2 aulas por semana</option>
                    <option value="3">3 aulas por semana</option>
                    <option value="4">4 aulas por semana</option>
                  </select>
                </FormField>

                <FormField
                  label="Data de início"
                  required
                  error={errors.startDate}
                >
                  <div className="relative">
                    <CalendarDays
                      size={16}
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#929bb0]"
                    />
                    <input
                      type="date"
                      value={form.startDate}
                      onChange={(e) =>
                        updateField("startDate", e.target.value)
                      }
                      className={`${inputClass(errors.startDate)} pl-10`}
                    />
                  </div>
                </FormField>

                <FormField
                  label="Mensalidade (R$)"
                  required
                  error={errors.monthlyPrice}
                >
                  <div className="relative">
                    <CircleDollarSign
                      size={16}
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#929bb0]"
                    />
                    <input
                      type="number"
                      min="1"
                      step="0.01"
                      value={form.monthlyPrice}
                      onChange={(e) =>
                        updateField("monthlyPrice", e.target.value)
                      }
                      placeholder="270,00"
                      className={`${inputClass(errors.monthlyPrice)} pl-10`}
                    />
                  </div>
                </FormField>
              </div>

              <div className="mt-5 rounded-xl border border-[#e9e7ff] bg-[#f8f7ff] p-4">
                <div className="flex items-start gap-3">
                  <CreditCard
                    size={18}
                    className="mt-0.5 shrink-0 text-[#5948e8]"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#5948e8]">
                      Informação financeira
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#68718a]">
                      O valor informado será utilizado futuramente para gerar
                      a cobrança mensal da matrícula. Nenhum pagamento será
                      realizado nesta etapa.
                    </p>
                  </div>
                </div>
              </div>
            </FormSection>

            <FormSection
              icon={FileText}
              title="Observações adicionais"
              description="Informações importantes sobre o aluno."
              number="05"
            >
              <FormField label="Observações">
                <textarea
                  rows={4}
                  value={form.observations}
                  onChange={(e) =>
                    updateField("observations", e.target.value)
                  }
                  placeholder="Adicione informações relevantes sobre o aluno, objetivos, preferências ou necessidades..."
                  className={`${inputClass()} resize-none py-3`}
                />
              </FormField>
            </FormSection>

            {success && (
              <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                <CheckCircle2
                  size={20}
                  className="mt-0.5 shrink-0 text-emerald-600"
                />
                <div>
                  <p className="text-sm font-semibold text-emerald-800">
                    Aluno cadastrado com sucesso!
                  </p>
                  <p className="mt-1 text-xs text-emerald-700">
                    O cadastro foi salvo no navegador.
                  </p>
                </div>
              </div>
            )}

            <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleReset}
                className="flex items-center justify-center gap-2 rounded-xl border border-[#e7e9f1] bg-white px-5 py-3 text-sm font-semibold text-[#68718a] transition hover:bg-[#f7f8fc]"
              >
                <X size={17} />
                Limpar formulário
              </button>

              <button
                type="submit"
                disabled={saving}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#5948e8] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#5948e8]/15 transition hover:bg-[#4938d0] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Save size={17} />
                {saving ? "Salvando..." : "Cadastrar aluno"}
              </button>
            </div>
          </div>

          <aside className="space-y-5 xl:sticky xl:top-24">
            <div className="rounded-2xl border border-[#e7e9f1] bg-white p-5 shadow-sm">
              <h3 className="text-sm font-bold">Resumo do cadastro</h3>
              <p className="mt-1 text-xs text-[#929bb0]">
                Confira as informações preenchidas.
              </p>

              <div className="mt-6 space-y-5">
                <SummaryItem
                  icon={User}
                  label="Aluno"
                  value={form.name || "Não informado"}
                />
                <SummaryItem
                  icon={Languages}
                  label="Idioma"
                  value={form.language || "Não selecionado"}
                />
                <SummaryItem
                  icon={GraduationCap}
                  label="Nível"
                  value={form.level || "Não selecionado"}
                />
                <SummaryItem
                  icon={UserRound}
                  label="Professor"
                  value={form.teacher || "Não selecionado"}
                />
                <SummaryItem
                  icon={BookOpen}
                  label="Plano"
                  value={form.plan || "Não selecionado"}
                />

                <div className="border-t border-[#e7e9f1] pt-5">
                  <p className="text-[11px] text-[#929bb0]">
                    Mensalidade prevista
                  </p>
                  <p className="mt-1 text-2xl font-bold">
                    {Number(form.monthlyPrice || 0).toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}
                  </p>
                  <p className="mt-1 text-[10px] text-[#929bb0]">
                    Valor informado no formulário
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#e9e7ff] bg-[#f2f0ff] p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#5948e8]">
                <GraduationCap size={20} />
              </div>
              <h3 className="mt-4 text-sm font-bold text-[#17213f]">
                Dica administrativa
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#68718a]">
                Antes de concluir a matrícula, confirme o nível do aluno e
                sua disponibilidade de horários com o professor responsável.
              </p>
            </div>

            <div className="rounded-2xl border border-[#e7e9f1] bg-white p-5">
              <div className="flex items-center gap-2 text-xs font-semibold">
                <CheckCircle2 size={16} className="text-emerald-600" />
                Cadastro organizado
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-[#929bb0]">
                Os dados acadêmicos, pessoais e financeiros ficarão
                organizados no perfil individual do aluno.
              </p>
            </div>
          </aside>
        </div>
      </form>
    </div>
  );
}

function inputClass(error?: string) {
  return `w-full rounded-xl border ${
    error ? "border-red-400" : "border-[#e7e9f1]"
  } bg-white px-3 py-3 text-xs text-[#17213f] outline-none transition placeholder:text-[#b0b7c8] focus:border-[#5948e8] focus:ring-2 focus:ring-[#5948e8]/10`;
}

function FormSection({
  icon: Icon,
  title,
  description,
  number,
  children,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  number: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-[#e7e9f1] bg-white p-5 shadow-sm sm:p-7">
      <div className="mb-6 flex items-start gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f0efff] text-[#5948e8]">
          <Icon size={20} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-bold">{title}</h2>
            <span className="text-[10px] font-semibold text-[#b0b7c8]">
              {number}
            </span>
          </div>
          <p className="mt-1 text-xs text-[#929bb0]">{description}</p>
        </div>
      </div>

      {children}
    </section>
  );
}

function FormField({
  label,
  required,
  error,
  children,
  className = "",
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="mb-2 block text-xs font-semibold text-[#34405c]">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      {children}

      {error && <p className="mt-1.5 text-[11px] text-red-500">{error}</p>}
    </div>
  );
}

function SummaryItem({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f7f8fc] text-[#5948e8]">
        <Icon size={15} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] text-[#929bb0]">{label}</p>
        <p className="mt-1 break-words text-xs font-semibold">{value}</p>
      </div>
    </div>
  );
}
