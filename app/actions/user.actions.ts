// "use server"

// import { revalidatePath } from "next/cache"
// import { dbConnect } from "../libs/dbconnect"
// import UserModel from "../models/user.model"
// import { redirect } from "next/navigation"
// import { User } from "../types"

// export const registerUSer = async(form:User)=>{
//     const user = {
//         firstname:String(form.get('firstname')),
//         lastname:String(form.get('lastname')),
//         email:form.get('email')?.toString(),
//         password:form.get('password')?.toString()
//     }

//     await dbConnect()
//     await UserModel.create(user)

//     revalidatePath("/users")
//     redirect("/users")
// }      

// export const getUser = async(id:string)=>{
//     await dbConnect()

//  const user =   await UserModel.findById(id)

//  if(!user){
//     alert ("user not found")
//     return;
//  } else {

//      return user;

//  }


// }


"use server"

import { revalidatePath } from "next/cache"
import { dbConnect } from "../libs/dbconnect"
import UserModel from "../models/user.model"
import { redirect } from "next/navigation"
import { User } from "../types"

export const registerUser = async(form:User)=>{
    const user = {
        firstname:form.firstname,
         lastname:form.lastname,
        email:form.email,
        password:form.password
    }

    await dbConnect()
    await UserModel.create(user)

    console.log("i am working")

    revalidatePath("/users")
    redirect("/users")
}  

export const getUser = async(id:string)=>{
    await dbConnect()

 const user =   await UserModel.findById(id)

 if(!user){
    alert ("user not found")
    return;
 } else {

     return user;

 }


}