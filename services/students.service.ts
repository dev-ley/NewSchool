
import type {
  Student,
  CreateStudentData,
  UpdateStudentData,
} from "@/types/student";

const STORAGE_KEY = "language-school-students";

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function getStoredStudents(): Student[] {
  if (!isBrowser()) {
    return [];
  }

  try {
    const storedData = localStorage.getItem(STORAGE_KEY);

    if (!storedData) {
      return [];
    }

    return JSON.parse(storedData) as Student[];
  } catch (error) {
    console.error("Erro ao carregar alunos:", error);
    return [];
  }
}

function saveStudents(students: Student[]): void {
  if (!isBrowser()) {
    return;
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

export const studentsService = {
  getAll(): Student[] {
    return getStoredStudents();
  },

  getById(id: string): Student | undefined {
    return getStoredStudents().find((student) => student.id === id);
  },

  create(data: CreateStudentData): Student {
    const students = getStoredStudents();

    const now = new Date().toISOString();

    const newStudent: Student = {
      ...data,
      id: crypto.randomUUID(),
      status: "ACTIVE",
      createdAt: now,
      updatedAt: now,
    };

    saveStudents([...students, newStudent]);

    return newStudent;
  },

  update(id: string, data: UpdateStudentData): Student | null {
    const students = getStoredStudents();

    const index = students.findIndex((student) => student.id === id);

    if (index === -1) {
      return null;
    }

    const updatedStudent: Student = {
      ...students[index],
      ...data,
      updatedAt: new Date().toISOString(),
    };

    students[index] = updatedStudent;

    saveStudents(students);

    return updatedStudent;
  },

  deactivate(id: string): boolean {
    const students = getStoredStudents();

    const index = students.findIndex((student) => student.id === id);

    if (index === -1) {
      return false;
    }

    students[index] = {
      ...students[index],
      status: "INACTIVE",
      updatedAt: new Date().toISOString(),
    };

    saveStudents(students);

    return true;
  },

  delete(id: string): boolean {
    const students = getStoredStudents();

    const filteredStudents = students.filter(
      (student) => student.id !== id
    );

    if (filteredStudents.length === students.length) {
      return false;
    }

    saveStudents(filteredStudents);

    return true;
  },
};
