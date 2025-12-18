import FoodCard from '@/Components/foods/FoodCard';
import React from 'react';
import CartItems from './CartItems';
import InputSearch from '@/Components/InputSearch';
import style from './foods.module.css'
export const metadata = {
  title: "All foods",
  description: "A best restaurant in Dinajpur",
};

   const getFoods=async(search)=>{
        const res = await fetch(`https://taxi-kitchen-api.vercel.app/api/v1/foods/random?search=${search}`, {next: {revalidate: 10}})
        
        const data = await res.json()
        await new Promise((resolve)=>setTimeout(resolve , 3000))
        return data.foods || []
    }
const FoodPage = async({searchParams}) => {
    const {search= ""}= await searchParams
 const foods = await getFoods(search)

    return (
        <div>
            <h3 className={`text-4xl font-bold ${style.bggreen}`}>Total <span className='text-green-400'> {foods.length}</span> foods found</h3>
             <div>
                <InputSearch></InputSearch>
             </div>
             <div className='flex gap-8'>
            
<div className='flex-1 md:grid grid-cols-3 gap-8 my-5'>
                {foods.map(food=><FoodCard key={food.id} food={food}></FoodCard>)}
            </div>
            
             <div className='flex flex-col p-4 w-80 border border-gray-400 rounded-2xl'>
                <h3 className='text-3xl font-bold'>Cart Items</h3>
                <hr />
                <CartItems></CartItems>
             </div>
             </div>
            
        </div>
    );
};

export default FoodPage;