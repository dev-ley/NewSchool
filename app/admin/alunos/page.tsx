
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Plus,
  Users,
  UserCheck,
  Clock,
  UserX,
  Filter,
  ChevronDown,
  MoreHorizontal,
  Mail,
  Phone,
  GraduationCap,
  ArrowUpRight,
  Download,
  SlidersHorizontal,
  Eye,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

type StudentStatus = "Ativo" | "Pendente" | "Inativo";

type Student = {
  id: number;
  name: string;
  email: string;
  phone: string;
  language: string;
  level: string;
  teacher: string;
  enrollmentDate: string;
  status: StudentStatus;
  initials: string;
  color: string;
};

const initialStudents: Student[] = [
  {
    id: 1,
    name: "Maria Oliveira",
    email: "maria.oliveira@email.com",
    phone: "(21) 99912-3456",
    language: "Inglês",
    level: "Intermediário",
    teacher: "Ana Souza",
    enrollmentDate: "05/11/2026",
    status: "Ativo",
    initials: "MO",
    color: "bg-violet-100 text-violet-700",
  },
  {
    id: 2,
    name: "Pedro Santos",
    email: "pedro.santos@email.com",
    phone: "(21) 99876-5432",
    language: "Francês",
    level: "Iniciante",
    teacher: "Ana Souza",
    enrollmentDate: "02/11/2026",
    status: "Ativo",
    initials: "PS",
    color: "bg-blue-100 text-blue-700",
  },
  {
    id: 3,
    name: "Julia Costa",
    email: "julia.costa@email.com",
    phone: "(21) 99765-4321",
    language: "Inglês",
    level: "Avançado",
    teacher: "Ana Souza",
    enrollmentDate: "28/10/2026",
    status: "Ativo",
    initials: "JC",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    id: 4,
    name: "Carlos Mendes",
    email: "carlos.mendes@email.com",
    phone: "(21) 99654-3210",
    language: "Inglês",
    level: "Iniciante",
    teacher: "Ana Souza",
    enrollmentDate: "15/10/2026",
    status: "Pendente",
    initials: "CM",
    color: "bg-orange-100 text-orange-700",
  },
  {
    id: 5,
    name: "Fernanda Lima",
    email: "fernanda.lima@email.com",
    phone: "(21) 99543-2109",
    language: "Francês",
    level: "Intermediário",
    teacher: "Ana Souza",
    enrollmentDate: "10/10/2026",
    status: "Ativo",
    initials: "FL",
    color: "bg-pink-100 text-pink-700",
  },
  {
    id: 6,
    name: "Lucas Ferreira",
    email: "lucas.ferreira@email.com",
    phone: "(21) 99432-1098",
    language: "Inglês",
    level: "Intermediário",
    teacher: "Ana Souza",
    enrollmentDate: "01/10/2026",
    status: "Inativo",
    initials: "LF",
    color: "bg-cyan-100 text-cyan-700",
  },
  {
    id: 7,
    name: "Beatriz Almeida",
    email: "beatriz.almeida@email.com",
    phone: "(21) 99321-0987",
    language: "Francês",
    level: "Iniciante",
    teacher: "Ana Souza",
    enrollmentDate: "25/09/2026",
    status: "Ativo",
    initials: "BA",
    color: "bg-indigo-100 text-indigo-700",
  },
  {
    id: 8,
    name: "Rafael Martins",
    email: "rafael.martins@email.com",
    phone: "(21) 99210-9876",
    language: "Inglês",
    level: "Avançado",
    teacher: "Ana Souza",
    enrollmentDate: "20/09/2026",
    status: "Pendente",
    initials: "RM",
    color: "bg-amber-100 text-amber-700",
  },
];

const statusStyles: Record<StudentStatus, string> = {
  Ativo: "bg-emerald-50 text-emerald-700",
  Pendente: "bg-amber-50 text-amber-700",
  Inativo: "bg-gray-100 text-gray-600",
};

export default function StudentsPage() {
  const [students, setStudents] = useState(initialStudents);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Todos");
  const [languageFilter, setLanguageFilter] = useState("Todos");
  const [selectedStudent, setSelectedStudent] = useState<number | null>(null);

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesSearch =
        student.name.toLowerCase().includes(search.toLowerCase()) ||
        student.email.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "Todos" || student.status === statusFilter;

      const matchesLanguage =
        languageFilter === "Todos" ||
        student.language === languageFilter;

      return matchesSearch && matchesStatus && matchesLanguage;
    });
  }, [students, search, statusFilter, languageFilter]);

  const activeStudents = students.filter(
    (student) => student.status === "Ativo"
  ).length;

  const pendingStudents = students.filter(
    (student) => student.status === "Pendente"
  ).length;

  const inactiveStudents = students.filter(
    (student) => student.status === "Inativo"
  ).length;

  const selected = students.find(
    (student) => student.id === selectedStudent
  );

  function deleteStudent(id: number) {
    const confirmed = window.confirm(
      "Tem certeza que deseja remover este aluno da lista demonstrativa?"
    );

    if (!confirmed) return;

    setStudents((current) =>
      current.filter((student) => student.id !== id)
    );

    setSelectedStudent(null);
  }

  return (
    <div className="min-h-screen bg-[#f7f8fc] p-5 text-[#17213f] sm:p-8">
      {/* HEADER */}
      <section className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <div className="mb-3 flex items-center gap-2 text-xs text-[#929bb0]">
            <span>Administração</span>
            <span>/</span>
            <span className="font-medium text-[#5948e8]">Alunos</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Gestão de alunos
          </h1>

          <p className="mt-2 text-sm text-[#68718a]">
            Gerencie os alunos, matrículas e informações acadêmicas.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button className="flex items-center justify-center gap-2 rounded-xl border border-[#e7e9f1] bg-white px-4 py-3 text-sm font-medium text-[#68718a] transition hover:bg-[#f7f8fc]">
            <Download size={17} />
            <span>Exportar</span>
          </button>

          <Link
            href="/admin/alunos/novo"
            className="flex items-center justify-center gap-2 rounded-xl bg-[#5948e8] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#5948e8]/15 transition hover:bg-[#4938d0]"
          >
            <Plus size={18} />
            Novo aluno
          </Link>
        </div>
      </section>

      {/* METRICS */}
      <section className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Total de alunos"
          value={students.length.toString().padStart(2, "0")}
          description="Todos os cadastros"
          icon={Users}
          iconColor="text-violet-600"
          iconBg="bg-violet-50"
        />

        <MetricCard
          title="Alunos ativos"
          value={activeStudents.toString().padStart(2, "0")}
          description="Matrículas em andamento"
          icon={UserCheck}
          iconColor="text-emerald-600"
          iconBg="bg-emerald-50"
        />

        <MetricCard
          title="Pendentes"
          value={pendingStudents.toString().padStart(2, "0")}
          description="Precisam de atenção"
          icon={Clock}
          iconColor="text-orange-600"
          iconBg="bg-orange-50"
        />

        <MetricCard
          title="Inativos"
          value={inactiveStudents.toString().padStart(2, "0")}
          description="Matrículas encerradas"
          icon={UserX}
          iconColor="text-gray-600"
          iconBg="bg-gray-100"
        />
      </section>

      {/* STUDENTS TABLE */}
      <section className="overflow-hidden rounded-2xl border border-[#e7e9f1] bg-white shadow-sm">
        {/* TABLE HEADER */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#e7e9f1] p-5 sm:p-6 xl:flex-row xl:items-center">
          <div>
            <h2 className="text-base font-bold">Todos os alunos</h2>
            <p className="mt-1 text-xs text-[#929bb0]">
              Consulte e gerencie os alunos cadastrados.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex items-center gap-2 rounded-xl border border-[#e7e9f1] px-3 py-2.5 sm:w-[240px]">
              <Search size={17} className="shrink-0 text-[#929bb0]" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Buscar aluno..."
                className="w-full bg-transparent text-xs outline-none placeholder:text-[#929bb0]"
              />
            </div>

            <div className="flex gap-2">
              <div className="relative flex-1 sm:flex-none">
                <Filter
                  size={15}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#929bb0]"
                />
                <select
                  value={statusFilter}
                  onChange={(event) => setStatusFilter(event.target.value)}
                  className="w-full appearance-none rounded-xl border border-[#e7e9f1] bg-white py-2.5 pl-9 pr-8 text-xs font-medium outline-none focus:border-[#5948e8]"
                >
                  <option value="Todos">Todos os status</option>
                  <option value="Ativo">Ativos</option>
                  <option value="Pendente">Pendentes</option>
                  <option value="Inativo">Inativos</option>
                </select>
                <ChevronDown
                  size={14}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#929bb0]"
                />
              </div>

              <div className="relative flex-1 sm:flex-none">
                <GraduationCap
                  size={15}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#929bb0]"
                />
                <select
                  value={languageFilter}
                  onChange={(event) => setLanguageFilter(event.target.value)}
                  className="w-full appearance-none rounded-xl border border-[#e7e9f1] bg-white py-2.5 pl-9 pr-8 text-xs font-medium outline-none focus:border-[#5948e8]"
                >
                  <option value="Todos">Todos os idiomas</option>
                  <option value="Inglês">Inglês</option>
                  <option value="Francês">Francês</option>
                </select>
                <ChevronDown
                  size={14}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#929bb0]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead>
              <tr className="bg-[#fafbfe] text-[10px] font-bold uppercase tracking-wider text-[#929bb0]">
                <th className="px-6 py-4">Aluno</th>
                <th className="px-5 py-4">Idioma / Nível</th>
                <th className="px-5 py-4">Professor</th>
                <th className="px-5 py-4">Matrícula</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Ações</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#f0f1f5]">
              {filteredStudents.map((student) => (
                <tr
                  key={student.id}
                  className="transition-colors hover:bg-[#fafbfe]"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${student.color}`}
                      >
                        {student.initials}
                      </div>

                      <div>
                        <p className="text-sm font-semibold">
                          {student.name}
                        </p>
                        <p className="mt-1 flex items-center gap-1.5 text-[11px] text-[#929bb0]">
                          <Mail size={12} />
                          {student.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-xs font-semibold">
                      {student.language}
                    </p>
                    <p className="mt-1 text-[11px] text-[#929bb0]">
                      {student.level}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-xs font-medium">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f0f1fa] text-[9px] font-bold text-[#5948e8]">
                        AS
                      </div>
                      {student.teacher}
                    </div>
                  </td>

                  <td className="px-5 py-4 text-xs text-[#68718a]">
                    {student.enrollmentDate}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-semibold ${statusStyles[student.status]}`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-current" />
                      {student.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => setSelectedStudent(student.id)}
                        title="Visualizar aluno"
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-[#929bb0] transition hover:bg-violet-50 hover:text-[#5948e8]"
                      >
                        <Eye size={16} />
                      </button>

                      <Link
                        href={`/admin/alunos/${student.id}`}
                        title="Editar aluno"
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-[#929bb0] transition hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Pencil size={16} />
                      </Link>

                      <button
                        onClick={() => deleteStudent(student.id)}
                        title="Remover aluno"
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-[#929bb0] transition hover:bg-red-50 hover:text-red-500"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredStudents.length === 0 && (
            <div className="px-6 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f0f1fa] text-[#929bb0]">
                <Search size={23} />
              </div>
              <h3 className="mt-4 text-sm font-bold">
                Nenhum aluno encontrado
              </h3>
              <p className="mt-1 text-xs text-[#929bb0]">
                Tente alterar os filtros ou o termo pesquisado.
              </p>
            </div>
          )}
        </div>

        {/* TABLE FOOTER */}
        <div className="flex flex-col justify-between gap-3 border-t border-[#e7e9f1] px-6 py-4 sm:flex-row sm:items-center">
          <p className="text-xs text-[#929bb0]">
            Exibindo <strong className="text-[#17213f]">{filteredStudents.length}</strong> de{" "}
            <strong className="text-[#17213f]">{students.length}</strong> alunos
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled
              className="rounded-lg border border-[#e7e9f1] px-3 py-2 text-xs text-[#929bb0] disabled:opacity-50"
            >
              Anterior
            </button>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#5948e8] text-xs font-semibold text-white">
              1
            </span>
            <button
              disabled
              className="rounded-lg border border-[#e7e9f1] px-3 py-2 text-xs text-[#929bb0] disabled:opacity-50"
            >
              Próxima
            </button>
          </div>
        </div>
      </section>

      {/* STUDENT DETAILS MODAL */}
      {selected && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#17213f]/40 p-4 backdrop-blur-sm"
          onClick={() => setSelectedStudent(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="student-modal-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-[#5948e8]">
                  Informações do aluno
                </p>
                <h2 id="student-modal-title" className="mt-1 text-lg font-bold">
                  Perfil do aluno
                </h2>
              </div>

              <button
                onClick={() => setSelectedStudent(null)}
                aria-label="Fechar"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-[#929bb0] hover:bg-[#f7f8fc]"
              >
                <X size={19} />
              </button>
            </div>

            <div className="mt-6 flex items-center gap-4">
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-full text-sm font-bold ${selected.color}`}
              >
                {selected.initials}
              </div>

              <div>
                <h3 className="font-bold">{selected.name}</h3>
                <p className="mt-1 text-xs text-[#929bb0]">
                  Aluno desde {selected.enrollmentDate}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4 border-t border-[#e7e9f1] pt-5">
              <DetailRow icon={Mail} label="E-mail" value={selected.email} />
              <DetailRow icon={Phone} label="Telefone" value={selected.phone} />
              <DetailRow
                icon={GraduationCap}
                label="Idioma"
                value={`${selected.language} • ${selected.level}`}
              />
              <DetailRow
                icon={Users}
                label="Professor"
                value={selected.teacher}
              />
            </div>

            <div className="mt-6 flex items-center justify-between">
              <span
                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[selected.status]}`}
              >
                {selected.status}
              </span>

              <Link
                href={`/admin/alunos/${selected.id}`}
                className="rounded-xl bg-[#5948e8] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#4938d0]"
              >
                Abrir perfil
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function MetricCard({
  title,
  value,
  description,
  icon: Icon,
  iconColor,
  iconBg,
}: {
  title: string;
  value: string;
  description: string;
  icon: React.ElementType;
  iconColor: string;
  iconBg: string;
}) {
  return (
    <article className="rounded-2xl border border-[#e7e9f1] bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-medium text-[#68718a]">{title}</p>
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconBg} ${iconColor}`}
        >
          <Icon size={20} />
        </div>
      </div>

      <h3 className="mt-5 text-2xl font-bold tracking-tight">{value}</h3>
      <p className="mt-2 text-[11px] text-[#929bb0]">{description}</p>
    </article>
  );
}

function DetailRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#f0f1fa] text-[#5948e8]">
        <Icon size={16} />
      </div>
      <div className="min-w-0">
        <p className="text-[10px] text-[#929bb0]">{label}</p>
        <p className="truncate text-xs font-medium">{value}</p>
      </div>
    </div>
  );
}
