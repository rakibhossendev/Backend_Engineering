import {Router} from "express"
import { authorization } from "../middleware/authorization.js";
import { getDashboard } from "../controller/admin.controller.js";

const adminRouter = Router();


adminRouter.get("/dashboard",authorization("admin"),getDashboard);

export default adminRouter