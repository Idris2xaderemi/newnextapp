import React from 'react'

const loading = () => {
  return (
<>
        <div className='w-full h-20 bg-gray-200'>

        </div>
        <div className='bg-gray-300'>
        
        <div className='grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2  p-5 gap-y-20 mt-20 '>
        {
             [...Array(10)].map((_, idx)=>(
                <div className='bg-white m-10 rounded-2xl p-5 text-start shadow-olive-800 shadow-2xl' key={idx}>
                    <div className='flex h-5 bg-gray-200 my-3 w-1/2'>

                    </div>



                    <h1 className='h-15 bg-gray-200 mb-5 font-bold'></h1>
                    <p className='line-clamp-5 h-40 bg-gray-200'></p>
                    <div className='my-10 h-2 w-1/3 bg-gray-200'>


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
  )
}

export default loading