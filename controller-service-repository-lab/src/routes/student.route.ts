import Router from "express"
import { RequestHandler } from "express";

interface StudentRouteType {
  createStudent: RequestHandler;
  getAllStudents: RequestHandler;
}


function createStudentRouter(studentController: StudentRouteType) {
    const router = Router();

    router.get("/", studentController.createStudent);
    router.get("/", studentController.getAllStudents);

    return router
}

export default createStudentRouter;