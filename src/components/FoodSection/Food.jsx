import React from 'react';
import { FaFlag } from 'react-icons/fa';

const Food = ({ food, handleCart }) => {
    return (
        <div className='hover:shadow-2xl p-4 rounded-md flex flex-col'>
            <img src={food.strMealThumb} alt="" className='rounded-md shadow-md' />
            <h3 className='text-2xl font-semibold'>{food.strMeal}</h3>
            <div className='flex-1'>
                <p className='flex items-center gap-2'><FaFlag></FaFlag> {food.strArea}</p>
                <p>For recipe <a target='blank' className='underline text-blue-600 cursor-pointer' href={food.strYoutube}>click</a> here</p>
            </div>
            <button onClick={() => handleCart(food)} className='btn btn-primary'>Add to cart</button>
        </div>
    );
};

export default Food;