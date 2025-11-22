import aj from "../config/arcjet.js";

const arcjetMiddleware=async(req,res,next)=>{

    const start = Date.now();

    try {
        const decision = await aj.protect(req,{requested:1});

        if(decision.isDenied()){
            if(decision.reason.isRateLimit()) return res.status(429).json({ error: "Rate limit exceeded" });
            if(decision.reason.isBot()) return res.status(403).json({ error: "Bot detected" });
        }
        
        const duration = Date.now() - start;
        console.log(`Request processed in ${duration}ms`);
        next();
    } catch (error) {
        console.log(`Arcjet middleware error: ${error}`);
        next(error);
    }
}
export default arcjetMiddleware;