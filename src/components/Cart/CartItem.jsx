import React from 'react';

const CartItem = ({item}) => {
    console.log(item);
    return (
        <div className='bg-amber-200 rounded-md shadow-sm p-2'>
            <p>{item.strMeal}</p>
        </div>
    );
};

export default CartItem;