import {Router} from "express";
import {uploadFile, uploadFiles} from "../../common/multer/multer.js";
import {fileValidation} from "../../middleware/file-validation-middleware.js";
import {authGuard} from "../../middleware/auth.middleware.js";
import * as userController from './user.controller.js';

export const userRouter = Router();

userRouter.post('/upload-profile-pic', authGuard, uploadFile('pp'),
    fileValidation,
    userController.uploadProfilePicture

)


userRouter.post('/upload-files',uploadFiles('cc',2),
    (req,res,next)=>{
        console.log(req.file);
        res.send('OK');
    })