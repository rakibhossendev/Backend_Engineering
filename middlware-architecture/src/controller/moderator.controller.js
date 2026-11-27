export function moderatorDashboard(req,res){
    res.status(200).json({
        success: true,
        message: "Moderator Dashboard",
        user: req.user,
        requestId: req.context.requestId
    })

    console.log(`[Request Id]: [${req.context.requestId}]`);
}