import Link from "next/link";
import React from "react";
import CartButton from "../CartButton";
import style from '@/app/foods/foods.module.css'

const FoodCard = ({ food}) => {
  const { title, foodImg, price, category,id } = food;

  return (
    <div className={`${style.bggreen} rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden`}>
      
      {/* Image */}
      <img
        src={foodImg}
        alt={title}
        className="w-full h-52 object-cover"
      />

      {/* Content */}
      <div className="p-4 space-y-2">
        <span className="text-sm text-orange-600 font-medium">
          {category}
        </span>

        <h2 className="text-lg font-semibold text-gray-800">
          {title}
        </h2>

        <p className="text-xl font-bold text-gray-900">
          ৳ {price}
        </p>

        {/* Buttons */}
        <div className="flex gap-3 pt-2">
       
<CartButton food={food}></CartButton>
          <Link href={`/foods/${id}`}
           
            className="btn btn-outline btn-success"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
