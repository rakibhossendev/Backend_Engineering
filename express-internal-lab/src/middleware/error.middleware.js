export const errorHandler = async (error,request,response,next) => {
    console.log(error.stack);

    response.status(error.statusCode || 500).json({
        success: false,
        message: error.message || "Internal Server Error"
    });
    next();
}

export default errorHandler