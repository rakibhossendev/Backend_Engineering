export const authenticate = async (request,response,next) => {
    const token = request.headers.authorization;

    if(!token){
        return response.status(401).send({
            success: false,
            message: "Unauthorized access"
        })
    }

    request.user = {
        id: 101,
        role: "admin"
    };
    next();
}