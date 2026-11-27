import express from "express";
import { logger } from "./middleware/logger.js";
import { requestContext } from "./middleware/request-context.js"
import { authenticate } from "./middleware/auth.js"
import  adminRouter  from "./routes/admin.route.js"
import moderatorRouter from "./routes/moderrator.route.js"
import userRouter from "./routes/user.route.js";

const app = express();

app.use(express.json());
app.use(logger);
app.use(requestContext)


app.use("/api/admin", authenticate, adminRouter)
app.use("/api/moderator",authenticate,moderatorRouter)
app.use("/api/user",userRouter)

app.use((error, req, res, next) => {
    console.error(error);

    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    })

})

export default app