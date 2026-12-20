import type { RequestHandler } from "express";
import AppError from "../utils/AppError.js";

const notFound: RequestHandler = (req,res,next) => {
    next(new AppError(`Route ${req.originalUrl} not found`, 404))
}

export default notFound