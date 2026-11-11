import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware.js";
import { getUser } from "../controllers/user.controller.js";

const router = Router();

router.get("/",authenticate,getUser);

export default router