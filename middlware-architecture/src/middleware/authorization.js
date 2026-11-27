export function authorization(...roles){

    return (req,res,next) => {
        if(!req.user){
            console.log(`[Unauthorized Access]`)
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            })
        }

        
        if(!roles.includes(req.user.role)){
            console.log("Warning: Your have not permission to access this data")
            return res.status(403).json({
                success: false,
                message: "Forbidden"
            })
        }

        console.log(req.user)
        next()
    }
}