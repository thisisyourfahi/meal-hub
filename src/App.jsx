import './App.css'

import React, { Suspense } from 'react';
import Navbar from './components/Navbar/Navbar';
import FoodSection from './components/FoodSection/FoodSection';

const foodPromise = fetch('https://www.themealdb.com/api/json/v1/1/search.php?f=a')
  .then(res => res.json());

const App = () => {
  return (
    <>
      <Navbar></Navbar>

      {/* FoodSection */}

      <Suspense fallback={<h1>Loading...</h1>}>
        <FoodSection foodPromise={foodPromise}></FoodSection>
      </Suspense>

      
    </>
  );
};

export default App;