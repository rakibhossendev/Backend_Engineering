import { Router } from "express";
import createStudentController from "../controller/student.controller.js";

const createStudentRouter = (studentService: Parameters<typeof createStudentController>[0]) => {
    const router = Router();
    const controller = createStudentController(studentService);

    router.get("/",controller.getAllStudents)
    router.get("/:id",controller.getStudentById)
    router.get("/mail/:email",controller.getStudentByEmail)
    router.post("/create",controller.createStudent)

    return router
}

export default createStudentRouter;