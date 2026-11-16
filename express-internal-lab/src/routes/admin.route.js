import { Router } from "express";
import { verifyAdmin } from "../middleware/admin/admin.middleware.js";

const router = Router();
router.use(verifyAdmin);

router.get("/",(request,response) => {
    response.json({
        success: true,
        message: "Admin Dashboard"
    });
})

router.get("/reports",(request,response) => {
    response.json({
        success: false,
        message: "Admin reports"
    })
})

export default router;