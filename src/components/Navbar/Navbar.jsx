import React from 'react';
import bannerLogo from '../../assets/logo1.jpg'

const Navbar = () => {
    return (
        <div className='container mx-auto mt-10 flex items-center justify-between'>
            <div className='flex items-center gap-2'>
                <img src={bannerLogo} alt="" className='w-24 rounded-full'/>
                <p className='text-3xl font-semibold'>Meal-Hub</p>
            </div>
            <div className='flex gap-4'>
                <a className='text-xl hover:bg-gray-300 p-2 rounded-md' href="">Home</a>
                <a className='text-xl hover:bg-gray-300 p-2 rounded-md' href="">Meals</a>
                <a className='text-xl hover:bg-gray-300 p-2 rounded-md' href="">Ratings</a>
            </div>
        </div>
    );
};

export default Navbar;