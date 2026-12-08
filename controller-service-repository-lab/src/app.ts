import express from "express"
import { createStudentRepositories } from "./repositories/student.repositories.ts";
import { createStudentService } from "./service/student.service.ts";
import { createStudentController } from "./controller/student.controller.ts";
import createStudentRouter from "./routes/student.route.ts";

const app = express();

const studentRepositories = createStudentRepositories();
const studentService = createStudentService(studentRepositories);
const studentController = createStudentController(studentService);
const studentRouter = createStudentRouter(studentController);
app.use("/students", studentRouter);

app.get("/",(req: express.Request,res: express.Response) => {
    res.send("Lab is running...")
})

// Error handling
app.use((err: any, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  if (err.message === "Student already exists") {
    return res.status(409).json({
      success: false,
      message: err.message,
    });
  }

  if (err.message === "Name and email are required") {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  console.error(err);

  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
});

export default app;

// cmd: curl -X POST http://localhost:5000/students -H "Content-Type: application/json" -d '{"name":"Rakib","email":"rakib@example.com"}'
