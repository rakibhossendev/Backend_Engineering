import express from "express"
import createStudentRepository from "./repository/student.repository.js"
import createStudentService from "./service/student.service.js";
import createStudentRouter from "./routes/student.route.js";
import notFound from "./middleware/notFound.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express()
app.use(express.json())

const studentRepository = createStudentRepository();
const studentService = createStudentService(studentRepository);

app.use("/api/students",createStudentRouter(studentService))
app.use(notFound);
app.use(errorHandler)

export default app