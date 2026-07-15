import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <div className='h-20 flex justify-center items-center gap-x-200 bg-white fixed w-full mb-25'>
        <span className='text-gray-700 text-3xl font-extrabold'>BLOGSAMPLE</span>
        <span className=' flex gap-4 font-semibold'>
            {/* <link rel="stylesheet" href="" /> */}
            {/* <a href="" className=''>blogs</a> */}
            <Link href={'/products'}>Products</Link>
            <Link href={'/blogs'}>Blogs</Link>
            <Link href={'/'}>Home</Link>
            {/* <a href="">About Us</a> */}
        </span>
    </div>
  )
}

export default Navbar