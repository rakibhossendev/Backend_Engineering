import { StudentDataType } from "../repositories/student.repositories.ts";

interface StudentRepoType {
  // Change the return type here to match your async implementation
  findByEmail: (email: string) => Promise<StudentDataType | null>;
  createData: (data: StudentDataType) => Promise<StudentDataType>;
  findAll: () => Promise<StudentDataType[]>;
}

export function createStudentService(createStudentRepositories: StudentRepoType) {
    async function createStudent(data: StudentDataType) {
        const { name, email } = data;

        if (!name || !email) {
            throw new Error("Name and email is required");
        }
        const exists = await createStudentRepositories.findByEmail(email);
        if (exists) {
            throw new Error("Student is already exists.")
        }
        return createStudentRepositories.createData(data)
    }

    async function getAllStudents() {
        return createStudentRepositories.findAll();
    }

    return {
        createStudent,
        getAllStudents
    }
}