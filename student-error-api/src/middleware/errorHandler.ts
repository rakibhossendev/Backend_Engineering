import type { ErrorRequestHandler } from "express";
import AppError from "../utils/AppError.js";

const errorHandler: ErrorRequestHandler = (err,req,res,next) => {
    if(res.headersSent) {
        next(err);
    }
    const isOperational = err instanceof AppError
    const statusCode = isOperational ? err.statusCode : 500;
    const message = isOperational ? err.message : "Internal server error."

    if(!isOperational){
        console.error("Unexpected Error: ",err)
    }
    res.status(statusCode).send({
        success: false,
        message,
        ...(process.env.NODE_ENV === "development" && {stack: err.stack})
    })
}

export default errorHandler