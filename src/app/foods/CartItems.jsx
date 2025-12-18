"use client"
import { CartContext } from '@/context/ContextProvider';
import React, { use } from 'react';

const CartItems = () => {
    const{cart}=use(CartContext)

    return (
        <div className='font-bold'>
            {cart.length} items found
        </div>
    );
};

export default CartItems;