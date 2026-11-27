import { Router } from "express";
import { authorization } from "../middleware/authorization.js";
import {moderatorDashboard} from "./../controller/moderator.controller.js"

const moderatorRouter = Router();

moderatorRouter.get("/dashboard",authorization("moderator"),moderatorDashboard)

export default moderatorRouter