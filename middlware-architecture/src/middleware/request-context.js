import {randomUUID} from "node:crypto"

export function requestContext(req,res,next){
    req.context = {
        requestId: randomUUID(),
        date: new Date(),
    }

    res.setHeader("X-Request-Id",req.context.requestId);
    next();
} 