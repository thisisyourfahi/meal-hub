import { use, useState } from "react";
import Food from "./Food";
import Cart from "../Cart/Cart";
import { ToastContainer, toast } from 'react-toastify';


const FoodSection = ({ foodPromise }) => {
    const data = use(foodPromise);
    const foods = data.meals;
    const [cart, setCart] = useState([]);
    const handleCart = (food) => {
        // console.log(food)
        setCart([...cart, food]);
        toast('Food Items added!', {
            autoClose: 1000
        });
    }

    const handleOrder = () => {
        toast.success('Your foods will delivered to you within 1 light year!', {
            autoClose: 2000
        });
        setCart([]);
    }

    return (
        <div className="container mx-auto flex gap-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 w-[80%] rounded-md bg-cyan-200">
                {
                    foods.map(food => <Food key={food.idMeal} food={food} handleCart={handleCart}></Food>)
                }
            </div>
            <div className="bg-blue-200 w-[20%] p-4 rounded-md space-y-2">
                <p className="text-2xl text-center underline">Cart</p>
                <Cart cart={cart}></Cart>
                {
                    cart.length > 0 && <button onClick={() => handleOrder()} className="btn btn-primary w-full">Order</button>
                }
            </div>
            <ToastContainer></ToastContainer>
        </div>
    );
};

export default FoodSection;