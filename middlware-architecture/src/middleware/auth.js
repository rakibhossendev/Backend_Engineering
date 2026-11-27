import { users } from "../data/data.js";

export function authenticate(req, res, next) {
    const token = req.headers.authorization;
    if (!token) {
        return res.status(401).send({
            success: false,
            message: "Authentication required"
        })
    }

    const user = users.find(user => `Bearer ${user.id}` === token);

    if(!user){
        return res.status(401).json({
            success: false,
            message: "Invalid Token"
        })
    }

    console.log(`[RequestId] [${req.context.requestId}]`)
    console.log(user)
    req.user = user


    next()
}