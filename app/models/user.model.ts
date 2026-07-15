import mongoose, { Mongoose } from "mongoose"
import { User } from "../types"



const UserSchema = new mongoose.Schema<User>({
    firstname:{type:String, required:true},
    lastname:{type:String, required:true},
    email:{type:String, required:true},
    password:{type:String, required:true, select:false},
}, {timestamps:true})   //using mongoose


// const UserSchema = new Schema<User>({
//     firstname:{type:String, required:true},
//     lastname:{type:String, required:true},
//     email:{type:String, required:true},
//     password:{type:String, required:true, select:false},
// }, {timestamps:true})   //using Schema


const UserModel =  mongoose.models.User || mongoose.model<User>("user", UserSchema) 
// || mongoose.models.User
// const UserModel = mongoose.models.User

export default UserModel;