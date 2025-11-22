import { Router } from "express";
import authorize from "../middlewares/auth.middleware.js";
import { createSubscription, getUserSubscriptions } from "../controllers/subscription.controller.js";

const subscriptionRouter=Router();

subscriptionRouter.get('/',(req,res)=>{
    res.send({title : 'GET all subscriptions'});
})

// Specific routes must come before parameterized routes
subscriptionRouter.get('/user/:id',authorize,getUserSubscriptions)

subscriptionRouter.get('/upcoming-renewals',(req,res)=>{
    res.send({title : 'GET upcoming renewals'});
})

subscriptionRouter.get('/:id',(req,res)=>{ 
    res.send({title : 'GET subscription details'});
})

subscriptionRouter.post('/',authorize,createSubscription)

subscriptionRouter.put('/:id/cancel',(req,res)=>{
    res.send({title : 'CANCEL subscription'});
})

subscriptionRouter.put('/:id',(req,res)=>{
    res.send({title : 'UPDATE subscription'});
})

subscriptionRouter.delete('/:id',(req,res)=>{
    res.send({title : 'DELETE subscription'});
})

export default subscriptionRouter;