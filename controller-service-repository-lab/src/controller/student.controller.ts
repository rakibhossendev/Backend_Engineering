import express, { type Request, Response } from "express"
import { StudentDataType } from "../repositories/student.repositories";

interface StudentServiceType {
    createStudent: (data: StudentDataType) => Promise<StudentDataType>;
    getAllStudents: () => Promise<StudentDataType[]>;
}

export function createStudentController(studentService: StudentServiceType) {
    async function createStudent(req: Request, res: Response, next: express.NextFunction) {
        try {
            const student = await studentService.createStudent(req.body);
            res.status(201).send({
                success: true,
                message: "Student Created successfully",
                data: student
            })
        } catch (error) {
            next(error)
        }
    }

    async function getAllStudents(req: Request, res: Response, next: express.NextFunction) {
        try {
            const students = await studentService.getAllStudents();

            res.status(200).send({
                success: true,
                message: "Data fetched successful",
                data: students
            })
        } catch (error) {
            next(error)
        }

    }

    return {
        createStudent,
        getAllStudents
    }

}

