export function verifyUser(request,response,next){
    const user = request.user;
    if(!user || user.role !== "admin"){
        return response.status(401).send({success: false,message: "You ar not valid user"})
    }
    console.log("Valid user.")
}