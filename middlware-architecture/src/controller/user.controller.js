export function userDashboard(req, res) {

    res.status(200).json({
        success: true,
        message: "User Dashboard",
        user: req.user,
        requestId: req.context.requestId
    })
    console.log(`[Request Id]: [${req.context.requestId}]`);
}