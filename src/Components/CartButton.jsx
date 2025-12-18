"use client"
import { CartContext } from '@/context/ContextProvider';
import React, { use, useState } from 'react';

const CartButton = ({food}) => {
    const [isCart, setIsCart]=useState(false)
    const{addToCart}=use(CartContext)
    const handleBtn=()=>{
        addToCart(food)
setIsCart(true)
    }
    return (
        <div>
               <button
          onClick={handleBtn}
            className="bg-green-400 text-green-100  border border-green-300 px-4 rounded-2xl font-medium py-2 hover:opacity-80 disabled:bg-gray-100 disabled:text-gray-300" 
            disabled={isCart}
          >
        {
            isCart ? 'Added' : 'Add to Cart'
        }
          </button>
        </div>
    );
};

export default CartButton;