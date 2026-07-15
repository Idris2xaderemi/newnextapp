import React from 'react'
import UserModel from '../models/user.model'
import { dbConnect } from '../libs/dbconnect'
import { User } from '../types'

const page = async () => {
    await dbConnect()
    const users:User[] = await UserModel.find()
  return (
    <div className='flex'>
        {
            users.map((_,idx)=>(
            <form action={`/user/{_._id}`} key={_._id}>
                <div className='flex border rounded-sm px-4 py-2'>
                    <div key={_._id }>{idx+1}{_.firstname+" "+_.lastname}</div>

                    <button className='bg-emerald-700 rounded-sm '>Get more info</button>
                </div>



            </form>

            ))
        }
    </div>
  )
}

export default page


// import React from 'react'
// import { dbConnect } from '../libs/dbconnect'
// import SkeletonLoader from '../components/SkeletonLoader'
// import useSWR from 'swr'
// "use client"

// const page = () => {

// const {data, error, isLoading} = useSWR(
// process.env.MONGODB_URI)

// if(isLoading) return <SkeletonLoader/>
// if(error) return <div className='text-red-400 text-center'>Error Loading Products</div>

// console.log(data.users)

// const results: User[] = data.users 
//   return (
//     <div>
//         results.map((_,idx)= >(
//             <div></div>
//         ))
//     </div>
//   )
// }

// export default page



