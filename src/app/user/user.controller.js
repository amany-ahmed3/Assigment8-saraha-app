
import * as userService from'./user.service.js';
export async function uploadProfilePicture(req,res,next){
    try{
       // get data from req
       const file = req.file;
       const userId = req.user?.sub ;
       // call service
       await userService.uploadProfilePicture(file,userId) ;
       // send response
        res.json({message:"Profile picture uploaded successfully", success:true});

    }catch(error){
        next(error);
    }
}