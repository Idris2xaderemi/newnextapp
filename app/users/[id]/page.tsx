import { getUser } from '@/app/actions/user.actions';
import React from 'react'

const page =  async ({params}:{params:Promise<{id:string}>}) => {
    const {id} = await params

    console.log(id);
    
    const user:User = await getUser(id)
  return (
    <div>This is the dynamic page</div>
  )
}

export default page

//display the user data   
// use nodemailer or resend to send mail to the user