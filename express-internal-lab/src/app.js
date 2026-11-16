import express from "express";
import { requestLogger } from "./middleware/logger.middleware.js";
import userRouter from "./routes/user.route.js";
import errorHandler from "./middleware/error.middleware.js";
import adminRouter from "./routes/admin.route.js"
import productRouter from "./routes/product.route.js";
import { verifyAdminAPI } from "./middleware/admin/admin.middleware.js";


const app = express();

app.use(express.json());
app.use(requestLogger);

app.use("/api/users/",userRouter);


app.use(productRouter);
app.use(verifyAdminAPI)
app.use("/api/admin",adminRouter);

app.use(errorHandler);
export default app;