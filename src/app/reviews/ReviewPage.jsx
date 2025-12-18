"use client"
import ReviewCard from '@/Components/ReviewCard';
import React, { useEffect, useState } from 'react';
import ReviewLoading from './ReviewLoading';
import { Anek_Bangla } from 'next/font/google';
const anek=Anek_Bangla({
    weight:["400"],
    subsets:['latin']
})
const ReviewPage = () => {
    const [review , setReview]=useState([])
    const[loading , setLoading]=useState(true)
    useEffect(()=>{
        fetch('https://taxi-kitchen-api.vercel.app/api/v1/reviews')
        .then((res)=>res.json())
        .then(data=>{
            setReview(data.reviews)
            setLoading(false)
        })
    },[])
    if(loading){
        return <ReviewLoading></ReviewLoading>
    }
    return (
        <div className={`${anek.className}`}>
                       <h3 className='text-4xl font-bold'>Total <span className='text-green-400'> {review.length}</span> reviews found </h3>
                       <div className='grid md:grid-cols-3 gap-8'>
                        {
                            review.map(reviewData=><ReviewCard key={reviewData.id} reviewData={reviewData}></ReviewCard>)
                        }
                       </div>
        </div>
    );
};

export default ReviewPage;