import { Student } from "../repository/student.repository.js"
import AppError from "../utils/AppError.js"


type StudentRepository = {
    findAll: () => Promise<Student[] | null>
    findById: (id: number) => Promise<Student | null>
    findByEmail: (email: string) => Promise<Student | null>
    createStudent: (data: Omit<Student, "id">) => Promise<Student>
}

const createStudentService = (studentRepository: StudentRepository) => {
    const getAllStudents = async () => {
        const students = await studentRepository.findAll();
        return students
    }
    const getStudentById = async (id: number) => {
        const student = await studentRepository.findById(id);
        if(!student){
            throw new AppError("Student not found",404)
        }
        return student
    }
    const getStudentByEmail = async (email: string) => {
        const student = await studentRepository.findByEmail(email);
        if(!student){
            throw new AppError("Student not found",404)
        }
        return student
    }
    const createStudent = async (data: Omit<Student, "id">) => {
        const {name, email} = data;
        if(!name?.trim() || !email?.trim()){
            throw new AppError("Name and Email are required",400)
        }
        const existsStudent = await studentRepository.findByEmail(email);
        if(existsStudent){
            throw new AppError("Student are already exists",409)
        }

        return studentRepository.createStudent({name,email})
    }

    return {
        getAllStudents,
        getStudentByEmail,
        getStudentById,
        createStudent
    }
}

export default createStudentService