export function getDashboard(req,res){
    
    res.status(200).json({
        success: true,
        message: "Admin Dashboard",
        user: req.user,
        requestId: req.context.requestId
    })
}