// import React from 'react'
// import { registerUSer } from '../actions/user.actions'




// const Register = () => {
//   return (
//         <div className=' flex /h-screen justify-center /items-center py-30 gap-7 '>
//           <form action={registerUSer} className='bg-gray-300 p-10 shadow-xl w-full sm:w-2/3 md:w-1/2 xl:w-1/3 rounded-sm '>
//             <div className='font-bold'>
//               <label htmlFor="firstname">First Name:</label> <br />
//               <input type="text" name='firstname'  className='border rounded-sm w-full outline-1  focus:outline-amber-200'/>
//             </div>
//             <div className='lastname'>
//               <label htmlFor="lastname">Last Name:</label> <br />
//               <input type="text" name='lastname' className='border rounded-sm w-full outline-1  focus:outline-amber-200'/>
//             </div>
//             <div className='email'>
//               <label htmlFor="email">Email:</label> <br />
//               <input type="text" name='email' className='border rounded-sm w-full outline-1  focus:outline-amber-200'/>
//             </div>
    
//             <div className='my-4 font-bold'>
//               <label htmlFor="password" className='font-semibold outline-1 outline-amber-300'>Password:</label> <br />
//               <input type="text" name='password' className='border rounded-sm w-full'/>
//             </div>
//             <button className='rounded-sm w-full bg-black text-white p-2 transition'>Register</button>
//           </form>
    
    
//         </div>
//   )
// }

// export default Register

// dns.setServers(['1.1.1.1', '8.8.8.8']);
"use client"

import React, { ChangeEvent, useState } from "react";
import { registerUser } from "../actions/user.actions";
import { User } from "../types";

const Register = () => {
  const [User, setUser] = useState<User>({
    firstname:"",
    lastname:"",
    email:"",
    password:"",
  })

const [loading, setLoading] = useState<boolean>(false)


  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
  console.log(e.target.value);  
    console.log(e.target.name);
    

    const {name, value }= e.target


    setUser({
      ...User,
      [name]:value
    });

    // console.log(User);
    

    
  };

  const submitForm=async(User:User)=>{
    console.log(User);
    setLoading(true)
    await registerUser(User)
    setLoading(true)
    console.log("I am working");
  
  }

  return (
        <div className=' flex /h-screen justify-center /items-center py-30 gap-7 '>
          <div className='bg-gray-300 p-10 shadow-xl w-full sm:w-2/3 md:w-1/2 xl:w-1/3 rounded-sm '>
            <div className='font-bold'>
              <label htmlFor="firstname">First Name:</label> <br />
              <input type="text" name='firstname'  className='border rounded-sm w-full outline-1  focus:outline-amber-200' onChange={handleChange}/>
            </div>
            <div className='lastname'>
              <label htmlFor="lastname">Last Name:</label> <br />
              <input type="text" name='lastname' className='border rounded-sm w-full outline-1  focus:outline-amber-200' onChange={handleChange}/>
            </div>
            <div className='email'>
              <label htmlFor="email">Email:</label> <br />
              <input type="text" name='email' className='border rounded-sm w-full outline-1  focus:outline-amber-200' onChange={handleChange}/>
            </div>
    
            <div className='my-4 font-bold'>
              <label htmlFor="password" className='font-semibold outline-1 outline-amber-300 ' >Password:</label> <br />
              <input type="text" name='password' className='border rounded-sm w-full' onChange={handleChange}/>
            </div>
            <button className='rounded-sm w-full bg-black text-white p-2 transition' onClick={()=>submitForm(User)}>{ loading ? "Registering...":"Register"}</button>
          </div>
    
    
        </div>
  )
};

export default Register





