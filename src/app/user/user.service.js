import * as userRepository from'./user.repository.js';
import {AppError} from "../../common/error/error.js";
import fs from 'node:fs';
export async function uploadProfilePicture(file,userId){
       // get user data
    const user = await userRepository.findUserById(userId);
    if(!user) throw new AppError("User not found",404);
      // get old image path -delete it
    if(user.profilePicPath) fs.unlinkSync(user.profilePicPath);
      // save new image path
    await userRepository.updateUser(userId,{profilePicPath:file.path});


}