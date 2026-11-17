
export type StudentStatus = "ACTIVE" | "PENDING" | "INACTIVE";

export interface Student {
  id: string;

  // Dados pessoais
  name: string;
  birthDate: string;
  cpf: string;

  // Contato
  email: string;
  phone: string;
  whatsapp: string;

  // Dados acadêmicos
  language: string;
  level: string;
  teacher: string;

  // Matrícula
  plan: string;
  weeklyFrequency: number;
  startDate: string;
  monthlyPrice: number;

  // Informações adicionais
  observations: string;

  // Controle
  status: StudentStatus;
  createdAt: string;
  updatedAt: string;
}

export type CreateStudentData = Omit<
  Student,
  "id" | "createdAt" | "updatedAt" | "status"
>;

export type UpdateStudentData = Partial<CreateStudentData>;
