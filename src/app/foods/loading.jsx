import FoodCardSkeleton from '@/Components/foods/Skeleton/FoodCardSkeleton';
import React from 'react';

const loading = () => {
    return (
        <div className='grid grid-cols-3 gap-8 my-5'>
            {
                [...Array(12)].map((_ , index)=><FoodCardSkeleton key={index}></FoodCardSkeleton>)
            }
        </div>
    );
};

export default loading;