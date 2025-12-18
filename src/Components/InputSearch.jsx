"use client"
import { useRouter, useSearchParams } from 'next/navigation';
import React from 'react';

const InputSearch = () => {
    const router = useRouter()
    const params = useSearchParams()
  
    const handleSubmit=(e)=>{
        e.preventDefault()
const value = e.target.search.value
const newParams = new URLSearchParams(params.toString())
newParams.set('search', value)
router.push(`?${newParams.toString()}`)
    }
    return (
        <div className='my-5'>
           <form onSubmit={handleSubmit}>
             <input className='w-lg px-2 py-2 h-10 focus:outline-green-400 border border-gray-400 rounded-l-2xl' type="text" name="search" id=""placeholder='Enter Food Name' />
            <button className='px-3 py-2 w-20 h-10 rounded-r-2xl bg-green-400 text-black'>Search</button>
           </form>
        </div>
    );
};

export default InputSearch;