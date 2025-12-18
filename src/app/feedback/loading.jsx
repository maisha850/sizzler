import FeedbackSkeleton from '@/Components/foods/Skeleton/FeedBackSkeleton';
import React from 'react';

const loading = () => {
    return (
        <div className='grid grid-cols-2 gap-8 my-5'>
            {
                [...Array(4)].map((_,i)=><FeedbackSkeleton key={i}></FeedbackSkeleton>)
            }
        </div>
    );
};

export default loading;