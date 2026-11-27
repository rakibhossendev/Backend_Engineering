import { Router } from "express";
import { authorization } from "../middleware/authorization.js";
import { userDashboard } from "../controller/user.controller.js";

const userRouter = Router();


userRouter.get("/dashboard",authorization('user'),userDashboard)

export default userRouter