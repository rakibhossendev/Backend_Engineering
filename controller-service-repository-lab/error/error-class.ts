class AppError extends Error{
    public readonly statusCode: number;
    public readonly status: string;
    public readonly isOptional: boolean;

    constructor(message: string, statusCode: number){
        super(message)
        this.statusCode = statusCode
        this.status = `${statusCode}`.startsWith("4") ? "Fail" : "Error"
        this.isOptional = true
        // Error.captureStackTrace(this,this.constructor)
    }
}

throw new AppError("student not found",404)
