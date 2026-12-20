class AppError extends Error{
    public readonly statusCode: number;
    public readonly isOperational = true;

    constructor(message: string,statusCode: number){
        super(message);
        this.name = "App Error"
        this.statusCode = statusCode

        Error.captureStackTrace(this,this.constructor)
    }
}

export default AppError