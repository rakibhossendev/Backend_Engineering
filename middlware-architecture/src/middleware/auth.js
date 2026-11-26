export function authenticate(req, res, next) {
    const token = req.headers.authorization;
    if (!token) {
        return res.status(401).send({
            success: false,
            message: "Authentication required"
        })
    }

    req.user = [
        {
            id: 101,
            role: 'admin'
        },
        {
            id: 102,
            role: "moderator"
        },
        {
            id: 103,
            role: "user"
        }
    ]


    next()
}