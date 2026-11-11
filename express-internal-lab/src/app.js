import express from "express";
import { requestLogger } from "./middleware/logger.middleware.js";
import router from "./routes/user.route.js";
import errorHandler from "./middleware/error.middleware.js";

const app = express();

app.use(express.json());
app.use(requestLogger);

app.use("/api/users/",router);

app.use(errorHandler);

export default app;