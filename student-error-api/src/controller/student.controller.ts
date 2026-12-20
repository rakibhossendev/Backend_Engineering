import { Student } from "../repository/student.repository.js"
import type { RequestHandler } from "express"
type StudentController = {
    getAllStudents: () => Promise<Student[] | null>
    getStudentByEmail: (email: string) => Promise<Student | null>
    getStudentById: (id: number) => Promise<Student | null>
    createStudent: (data: Omit<Student, "id">)=> Promise<Student>
}

const createStudentController = (studentService: StudentController) => {
    const getAllStudents: RequestHandler = async (req,res) => {
        const students = await studentService.getAllStudents()
        res.status(200).send({
            success: true,
            message: "Student fetched successfully",
            data: students
        })
    } 
    const getStudentById: RequestHandler =async (req,res) => {
        const id = Number(req.params.id)
        const student = await studentService.getStudentById(id)
        res.status(200).send({
            success: true,
            message: "Student find successfully",
            data: student 
        })
    }
    const getStudentByEmail: RequestHandler = async (req,res) => {
        const email = req.body.email;
        const student = await studentService.getStudentByEmail(email);
        res.status(200).send({
            success: true,
            message: "Student found!!!",
            data: student
        })
    }
    const createStudent: RequestHandler = async (req,res) => {
        const student = await studentService.createStudent(req.body);
        res.status(200).send({
            success: true,
            message: "Student create successfully",
            data: student
        })
    }

    return {getAllStudents,getStudentByEmail,getStudentById,createStudent}

}

export default createStudentController