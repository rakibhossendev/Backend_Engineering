export const requestLogger = async (request,response,next) =>{
    console.log(`[${new Date().toISOString()}] ${request.method} ${request.originalUrl}`);
    next();
}