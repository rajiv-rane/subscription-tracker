import Subscription from '../models/subscription.model.js';
import {workflowClient} from '../config/upstash.js';
import { SERVER_URL, QSTASH_URL, QSTASH_TOKEN } from '../config/env.js';
export const createSubscription=async(req,res,next)=>{
    try {

        // for checking errors:
        // console.log('req.user:', req.user);
        // console.log('req.user._id:', req.user?._id);

        if (!req.user) {
            return res.status(401).json({ success: false, message: 'User not authenticated' });
        }

        const subscription=await Subscription.create({
            ...req.body,
            user:req.user._id,
        });

        let workflowRunId = null;
        try {
            // Check if required config is present
            if (!SERVER_URL) {
                console.error('SERVER_URL is not set. Cannot trigger workflow.');
            } else if (!QSTASH_URL || !QSTASH_TOKEN) {
                console.error('QSTASH_URL or QSTASH_TOKEN is not set. Cannot trigger workflow.');
            } else {
                console.log('Triggering workflow with URL:', `${SERVER_URL}/api/v1/workflows/subscription/reminder`);
                console.log('Subscription ID:', subscription._id.toString());
                console.log('WorkflowClient methods:', Object.keys(workflowClient));
                console.log('Has trigger method?', typeof workflowClient.trigger);
                
                // Check if trigger method exists
                if (typeof workflowClient.trigger !== 'function') {
                    console.error('workflowClient.trigger is not a function. Available methods:', Object.keys(workflowClient));
                    throw new Error('workflowClient.trigger method not found');
                }
                
                const workflowResponse = await workflowClient.trigger({
                    url:`${SERVER_URL}/api/v1/workflows/subscription/reminder`,
                    body:{subscriptionId:subscription._id.toString()},
                    headers:{'content-type':'application/json'},
                    retries:0,
                });
                
                console.log('Workflow response type:', typeof workflowResponse);
                console.log('Workflow response:', JSON.stringify(workflowResponse, null, 2));
                console.log('Workflow response keys:', workflowResponse ? Object.keys(workflowResponse) : 'null/undefined');
                
                // Try different possible response structures
                workflowRunId = workflowResponse?.workflowRunId 
                    || workflowResponse?.id 
                    || workflowResponse?.messageId
                    || workflowResponse?.requestId
                    || workflowResponse?.workflowId
                    || (workflowResponse && typeof workflowResponse === 'string' ? workflowResponse : null);
                
                console.log('Extracted workflowRunId:', workflowRunId);
            }
        } catch (error) {
            console.error('Error triggering workflow:', error);
            console.error('Error details:', {
                message: error.message,
                stack: error.stack,
                name: error.name
            });
            // Don't fail the subscription creation if workflow fails
        }

        res.status(201).json({
            success:true,
            data:subscription,
            workflowRunId: workflowRunId
        });
        
    } catch (e) {
        console.error('Error creating subscription:', e);
        return next(e);
    }
}


export const getUserSubscriptions=async(req,res,next)=>{
    try {
        // Check if the user is the same as the one in the token
        const userIdFromParams = req.params.id;
        const authenticatedUserId = req.user._id.toString();
        
        if(authenticatedUserId !== userIdFromParams){
            const error=new Error('You are not the owner of this account');
            error.statusCode=403;
            throw error;
        }
        
        // Build filter object
        const filter = { user: userIdFromParams };
        
        // Add category filter if provided
        if (req.query.category) {
            filter.category = req.query.category;
        }
        
        // Add status filter if provided
        if (req.query.status) {
            filter.status = req.query.status;
        }
        
        const subscriptions = await Subscription.find(filter);

        res.status(200).json({
            success: true,
            data: subscriptions
        });
        
    } catch (e) {
        next(e);
    }
}
/*
{
    "name":"JS Mastery Pro Elite",
    "price":139.00,
    "currency":"USD",
    "frequency":"monthly",
    "category":"entertainment",
    "startDate":"2025-01-15T00:00:00.000Z",
    "paymentMethod":"Credit card"
}
 */