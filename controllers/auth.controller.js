import mongoose from "mongoose"
import User from "../models/user.model.js"
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { JWT_SECRET, JWT_EXPIRES_IN } from "../config/env.js";
// what is a req body? -> req.body is an object that contains data sent by the client to the server in an HTTP request. 
// It is commonly used in POST and PUT requests to send data such as form submissions, JSON payloads, or file uploads. The req.body object is populated by middleware like express.json() or express.urlencoded() in Express.js applications.
export const signUp=async(req,res,next)=>{

    if (mongoose.connection.readyState !== 1) {
      const err = new Error('Database not connected');
      err.statusCode = 503;
      return next(err);
    }
    
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        // logic to create a new user
        const { name, email, password } = req.body;

        const existingUser=await User.findOne({email}).session(session);

        if(existingUser){
            const error=new Error('User with this email already exists');
            error.statusCode=409;
            throw error;
        }
        // Hash the password before saving it to the database for security reasons.
        const salt=await bcrypt.genSalt(10);
        const hashedPassword=await bcrypt.hash(password,salt);

        // Normalize email to lowercase (matching user model)
        const normalizedEmail = email?.toLowerCase().trim();
        console.log('Creating user with email:', normalizedEmail);

        const newUsers=await User.create([{
            name,
            email: normalizedEmail,
            password:hashedPassword
        }],{session});

        console.log('User created successfully:', { id: newUsers[0]._id, email: newUsers[0].email, name: newUsers[0].name });

        // const token=jwt.sign({userId:newUsers[0]._id},process.env.JWT_SECRET,{
        //     expiresIn:process.env.JWT_EXPIRES_IN
        // });
        const token=jwt.sign({userId:newUsers[0]._id}, JWT_SECRET || process.env.JWT_SECRET,{
            expiresIn: JWT_EXPIRES_IN || process.env.JWT_EXPIRES_IN
        });

        await session.commitTransaction();
        session.endSession();
        
        console.log('Transaction committed, user saved to database');

        res.status(201).json({
            success:true,
            message:'User created successfully',
            data:{
                token,
                user:newUsers[0]
            }
        });
    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        next(error);
    }
}

export const signIn=async(req,res,next)=>{
    try{
        const { email, password } = req.body;

        console.log('Sign-in attempt for email:', email);
        
        // Normalize email to lowercase (matching user model)
        const normalizedEmail = email?.toLowerCase().trim();
        console.log('Normalized email:', normalizedEmail);

        const user=await User.findOne({email: normalizedEmail});
        
        console.log('User found:', user ? { id: user._id, email: user.email, name: user.name } : 'null');

        if(!user){
            // Check if user exists with different case
            const allUsers = await User.find({});
            console.log('All users in database:', allUsers.map(u => ({ email: u.email, name: u.name })));
            
            const error=new Error('user not found');
            error.statusCode=401;
            throw error;
        }

        const isPasswordValid=await bcrypt.compare(password,user.password);

        if(!isPasswordValid){
            const error=new Error('Invalid password');
            error.statusCode=401;
            throw error;
        }
        
        const secret = JWT_SECRET || process.env.JWT_SECRET;
        const expiresIn = JWT_EXPIRES_IN || process.env.JWT_EXPIRES_IN;
        console.log('Signing token with secret:', secret ? 'SECRET_EXISTS' : 'NO_SECRET');
        console.log('Token expires in:', expiresIn);
        
        const token=jwt.sign({userId:user._id}, secret, {
            expiresIn: expiresIn
        });
        
        console.log('Token created successfully');

        res.status(200).json({
            success:true,
            message:'User signed in successfully', 
            data:{
                token,
                user
            }
        });
    }
    catch(error){
        next(error);
    }
}

export const signOut=async(req,res,next)=>{
    
}