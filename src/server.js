import express from 'express';
import './common/db/connection.js'
import mongoose from "mongoose";
import {authRouter} from "./app/auth/auth.route.js";
import {messageRouter} from "./app/message/message.route.js";
import {userRouter} from "./app/user/user.route.js";
import {config} from "./config/config.js";
import cors from 'cors';
import {globalErrorHandler} from "./middleware/error.middleware.js";
import rateLimit from "express-rate-limit";
import {toMs} from "./common/utils/index.js";
import {AppError} from "./common/error/error.js";
import helmet from 'helmet';

const app = express();

// helmet on response
app.use(helmet());

// parse incoming req.body [json]
app.use(express.json());

const limiter =rateLimit({
    limit:3,
    windowMs:toMs(1,'m'),
    standardHeaders:'draft-8',
    handler:function (req,res,next){
       throw new AppError(this.message,this.statusCode);
    }
});
app.use(['/api/auth/send-otp','/api/auth/login'],limiter);

// form-data
app.use(cors({origin:[config.serverFE]}));

// access static file /uploads
app.use('/uploads',express.static('uploads'));

app.use('/api/auth',authRouter);
app.use('/api/message',messageRouter);
app.use('/api/user',userRouter);
//

app.use(globalErrorHandler);
const server= app.listen(config.port,()=>{
    console.log(`Server running on port ${config.port}`);
});

const shutdown = async ()=>{
    await mongoose.disconnect();
    server.close();
    process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
