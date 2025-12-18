"use client"
import { useRouter } from 'next/navigation';
import React from 'react';

const FeedBackForm = ({postFeedback}) => {
    const router= useRouter()
    const handleSubmit=async(e)=>{
e.preventDefault()
const message = e.target.message.value
// const res = await fetch(`${process.env.NEXT_PUBLIC_server}/api/feedback`, {
//     method: "POST",
//     headers:{
//         "Content-Type": 'application/json'
//     },
//     body: JSON.stringify({message})
// })
// const data = await res.json()
const data = postFeedback(message)
if(data.insertedId){
    alert('FeedBack Added!')
    router.push('/feedback')
}
    }
    return (
        <div className=''>
            <form  onSubmit={handleSubmit} className='flex flex-col justify-center items-center gap-5 '>
                <textarea className='border p-3 border-dashed rounded-xl' name="message" id="" cols="50" rows="10"></textarea>
                <button className='btn btn-neutral '>Add Feedback</button>
            </form>
        </div>
    );
};

export default FeedBackForm;