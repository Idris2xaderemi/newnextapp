import React from 'react'

const page = () => {
  return (
    <div className=' flex /h-screen justify-center /items-center py-30 gap-7 '>
      <div className='bg-gray-300 p-10 shadow-xl w-full sm:w-2/3 md:w-1/2 xl:w-1/3 rounded-sm '>
        <div className='font-bold'>
          <label htmlFor="Email">Email:</label> <br />
          <input type="text"  className='border rounded-sm w-full outline-1  focus:outline-amber-200'/>
        </div>

        <div className='my-4 font-bold'>
          <label htmlFor="Password font-semibold outline-1 outline-amber-300">Password:</label> <br />
          <input type="text"  className='border rounded-sm w-full'/>
        </div>
        <button className='rounded-sm w-full bg-black text-white p-2 hover:bg-red-300  sm:hover:bg-lime-400 lg:hover:bg-emerald-600 hover:text-black hover:-translate-y-3 transition duration-500 delay-200 ease-in-out hover:scale-110 /hover:animate-spin text-md'>Log In</button>
      </div>


      <div className='w'></div>


    </div>
  )
}

export default page