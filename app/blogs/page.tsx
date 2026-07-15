import React from 'react'
import { posts } from './blogtypes'
import Navbar from './Navbar'

const Blogs = async() => {
    const data = await fetch('https://dummyjson.com/posts')
    const blogs = await data.json()

    const convBlogs:posts[] = blogs.posts
  return (
    <>
        <Navbar/>
        <div className='bg-gray-300'>
        
        <div className='grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2  p-5 gap-y-20 mt-20 '>
        {
            convBlogs.map((_, idx)=>(
                <div className='bg-white m-10 rounded-2xl p-5 text-start shadow-olive-800 shadow-2xl' key={idx}>
                    <div className='flex m-3'>
                        <div className='me-3'><span className='text-blue-400'>User ID: </span>{_.userId}</div>
                        <div><span className='text-blue-400'>Views: </span>{_.views}</div>
                    </div>



                    <h1 className=' text-3xl mb-5 font-bold'>{_.title}</h1>
                    <p className='line-clamp-5 '>{_.body}</p>
                    <div className='my-10'>
                        <div className='flex gap-3 flex-1'>
                            <div>❤ {_.reactions.likes}</div>
                            <div>💔 {_.reactions.dislikes}</div>
                        </div>

                    </div>
                    

                </div>
                // <h1 key={idx}>{idx+1}. {prod.title}</h1>
                // <div key={idx} className='border border-gray-300 rounded-2xl p-3 flex gap-3 /basis-1/2 hover:shadow'>
                //   <Image src={prod.images[0]} alt='product image' width={300} height={300} className='size-50 bg-black rounded-2xl'/>



                //   <div className='flex flex-col justify-between'>
                //     <p className='text-lg font-bold'>{prod.title}</p>
                //     <p className='line-clamp-2 text-sm'>{prod.description}</p>
                //     <p>MOQ: {prod.minimumOrderQuantity}</p>
                //     <code>${prod.price}</code>


                //     <div>
                //       <button className='px-4 py-2 bg-black text-white rounded-lg hover:-translate-y-1 transition-all'>View details</button>
                //     </div>
                //   </div>

                //   {/* <Image src={"https://images.unsplash.com/photo-1773332611573-5e5bfa8e5de5?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"} alt='' width={200} height={200}/> */}
                // </div>


            ))
        }
        </div>
        
        
        
        {/* <Footer/> */}
        
        </div>

    </>

    


    //     {
    //   "id": 1,
    //   "title": "His mother had always taught him",
    //   "body": "His mother had always taught him not to ever think of himself as better than others. He'd tried to live by this motto. He never looked down on those who were less fortunate or who had less money than him. But the stupidity of the group of people he was talking to made him change his mind.",
    //   "tags": [
    //     "history",
    //     "american",
    //     "crime"
    //   ],
    //   "reactions": {
    //     "likes": 192,
    //     "dislikes": 25
    //   },
    //   "views": 305,
    //   "userId": 121
    // },
  )
}

export default Blogs