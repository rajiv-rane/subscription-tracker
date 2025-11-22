const errorMiddleware=(err,req,res,next)=>{
    try {
        let error={ ...err};

        error.message=err.message;

        console.log(err);

        // Mongoose bad ObjectId
        if(err.name==='CastError'){
            const message='Resource not found';
            error=new Error(message);
            error.statusCode=404;
        }

        // Mongoose duplicate key 
        if(err.code===11000){
            const message='Duplicate field value entered';
            error = new Error(message);
            error.statusCode=400;
        }

        // Mongoose validation error
        if(err.name==='ValidationError'){
            const message=Object.values(err.errors).map(val=>val.message);
            error=new Error(message.join(', '));
            error.statusCode=400;
        }

        // res.status(error.statusCode || 500).json({success: false, error: error.message || 'Server Error'});
        // { changed code }
        const statusCode = error.statusCode || err.statusCode || 500;
        const message = error.message || err.message || 'Server Error';

        console.log(`Sending error response: ${statusCode} - ${message}`);

        // { changed code }
        res.status(statusCode).json({
            success: false, 
            error: message
        });
        
    } catch (error) {
        // next(error);
        console.error('Error in errorMiddleware:', error);
        // { changed code }
        res.status(500).json({
            success: false,
            error: 'Internal Server Error'
        });
    }
};

export default errorMiddleware;