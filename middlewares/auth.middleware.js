import { JWT_SECRET } from "../config/env.js"
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";


const authorize=async(req,res,next)=>{
    try {
        let token;

        // logging
        console.log('All headers:', req.headers);
        console.log('Authorization header:', req.headers['authorization']);

        if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')){
            token=req.headers.authorization.split(' ')[1];
        }
        if(!token) {
            console.log('No token provided');
            return res.status(401).json({message:'Unauthorized - No token provided. Please include Authorization header with Bearer token.'});
        }

        const secret = JWT_SECRET || process.env.JWT_SECRET;
        console.log('JWT_SECRET from env:', JWT_SECRET ? 'SET' : 'NOT SET');
        console.log('process.env.JWT_SECRET:', process.env.JWT_SECRET ? 'SET' : 'NOT SET');
        console.log('Using secret:', secret ? 'SECRET_EXISTS' : 'NO_SECRET');
        
        const decoded=jwt.verify(token, secret);
        console.log('Token decoded successfully. userId:', decoded.userId);
        const user= await User.findById(decoded.userId);

        if(!user) {
            console.log('User not found for userId:', decoded.userId);
            return res.status(401).json({message:'Unauthorized - User not found'});
        }
        
        console.log('Authenticated user:', user);
        req.user = user;
        req.tokenPayload = decoded;
        next();
            
    } catch (error) {
        console.log('Authorization error:', error.message);
        res.status(401).json({message:'Unauthorized',error:error.message});
    }

}
export default authorize;