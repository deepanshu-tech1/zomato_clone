import React from 'react'
import Vid from './Components/Vid'
import Food from './Components/Food'
import Smcard from './Components/Smcard'
import Mob from './Components/Mob'
import BigCard from './BigCard'
import CardSec from './CardSec'
import MobileSec from './MobileSec'
import Footer from './Footer'
import Button from "./Components/Button"
import GoldBanner from './Components/GoldBanner'
// import playstore from "./assets/images/apple.png"


const App = () => {
  return (
    <div className='flex flex-col w-full h-full select-none '>
      <Vid/>
      <Food/>
      <Mob/>
      <CardSec/>
      <GoldBanner/>
      <MobileSec/>
      <Footer/>
      
      

    
     
      
    </div>
  )
}

export default App
