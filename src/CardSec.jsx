import React from 'react'
import BigCard from './BigCard';
import zomato from "./assets/images/Zomato.avif" 
import blinkit from "./assets/images/Blinkit.avif" 
import district from "./assets/images/District.avif"; 
import hyperpure from "./assets/images/HyperPure.avif"

const CardSec = () => {
  return (
    <div className='flex flex-col items-center justify-center gap-5 mt-2.5 h-screen w-full  text-center'>
        <h1 className='text-8xl font-bold'>eternal</h1>
    <h3 className='font-medium opacity-50 text-3xl mb-10'>POWERING INDIA’S <br />CHANGING LIFESTYLES</h3>    

    {/* card section div */}
    <div className='h-[60%] w-[80%]  flex items-center justify-evenly'>
             <BigCard image={zomato}

      title="Zomato"
      description="Get the app now to start ordering your favorite dishes!"
      
      borderColor="bg-pink-200"
      gradient="bg-gradient-to-b from-pink-100 via-white to-white"/> 
    
     <BigCard image={blinkit}
             
      title="Blinkit"
      description="Choose form  30000+ products & get them delivered at your doorstep"
      
      borderColor="bg-yellow-200"
      gradient="bg-gradient-to-b from-yellow-100 via-white to-white" /> 
      <BigCard image={district}
             
      title="district"
      description="the best of events, movies, dining, and everythimg you love!"
      
      borderColor="bg-blue-200"
      gradient="bg-gradient-to-b from-blue-100 via-white to-white" /> 
      <BigCard image={hyperpure}
             
      title="Zomato"
      description="Get the app now to start ordering your favorite dishes!"
      
      borderColor="bg-red-200"
      gradient="bg-gradient-to-b from-red-100 via-white to-white" /> 
    
    </div>

    </div>
  )
}

export default CardSec;
