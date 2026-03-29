import React from 'react';
import CartItem from './CartItem';

const Cart = ({cart}) => {
    return (
        <div className='space-y-2'>
            {
                cart.length > 0 && <p>Total Items: {cart.length}</p>
            }
            {
                cart.map(item => <CartItem key={item.idMeal} item={item}></CartItem>)
            }
            
        </div>
    );
};

export default Cart;