
export function verifyAdmin(request,response,next){
    const user = request.user;

    if(!user || user.role !== "admin"){
        return response.status(403).json({success: false,message: "Admin permission required"})
    };
    console.log("Admin permission verified");
    
    next();
}

export function verifyAdminAPI(request,response,next){
    request.user = {
        id: 101,
        role: "admin"
    }

    next();
}

export const authorize = (...role) => {
    return (request,response,next) => {
        
    }
}