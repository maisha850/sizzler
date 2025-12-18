import ReviewCardSkeleton from '@/Components/foods/Skeleton/ReviewCardSkeleton';
import React from 'react';

const ReviewLoading = () => {
    return (
               <div className='grid grid-cols-3 gap-8 '>
            {
                [...Array(12)].map((_ , index)=><ReviewCardSkeleton key={index}></ReviewCardSkeleton>)
            }
        </div>
    );
};

export default ReviewLoading;