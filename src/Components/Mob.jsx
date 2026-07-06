import React from 'react'
import mobile from "../assets/images/mobile.avif"
import Smcard from './Smcard'
import schedule from "../assets/images/schedule.avif";
import gourmet from "../assets/images/gourmet.avif"
import offer from "../assets/images/offer.avif"
import train from "../assets/images/train.avif"
import collection from "../assets/images/collections.avif";
import healthy from "../assets/images/healthy.avif"
import vegMode from "../assets/images/vegMode.avif"
import giftCard from "../assets/images/gift.avif"
import party from "../assets/images/party.avif"

const Mob = () => {
  return (
    <div className='flex flex-col gap-7 items-center justify-start w-full h-screen pt-18 bg-amber-100'>
        <h1 className='text-6xl text-red-500 opacity-80 text-center font-medium'>What’s waiting for you <br />on the app?</h1>
        <h3 className='text-xl font-md opacity-55 '>Our app is packed with features that <br /> enable you to experience food <br /> delivery like never before</h3>
       <div className='flex w-full items-center justify-center  relative'>
        <div className='h-40 w-30 absolute bottom-58 left-110 '> 
            <Smcard text="Collections" image={vegMode}/>
        </div>
        <div className='h-40 w-30 absolute bottom-54 left-76 '> 
            <Smcard text="Collections" image={healthy}/>
        </div>
        <div className='h-40 w-30 absolute bottom-24 left-116 '> 
            <Smcard text="Collections" image={giftCard}/>
        </div>
        <div className='h-40 w-30 absolute bottom-20 left-84 '> 
            <Smcard text="Plan a party" image={party}/>
        </div>
        

        <div className='relative w-75 h-100'><img src={mobile}   className=' object-cover' />
        <div className='h-40 w-30 absolute bottom-25 left-20'> 
            <div className="flex flex-col gap-5 p-2 w-30 h-36 rounded-2xl bg-white text-center shadow-[0_0_30px_rgba(0,0,0,0.4)]">

  <div className="w-full h-[70%]">
    <img
      src={schedule}
      alt=""
      className="w-full h-full object-cover rounded-lg"
    />
  </div>

  <p> Schedule <br /> your order</p>

</div>
        </div>
    
        
        </div>

         <div className='h-40 w-30 absolute bottom-56 right-120'> 
            <Smcard text="Gourmet" image={gourmet}/>
        </div> 
        <div className='h-40 w-30 absolute bottom-60 right-85'> 
            <Smcard text="offers" image={offer}/>
        </div> 
        <div className='h-40 w-30 absolute bottom-20 right-110 '> 
            <Smcard text="Food on train" image={train}/>
        </div> 
        <div className='h-40 w-30 absolute bottom-25 right-80 '> 
            <Smcard text="Collections" image={collection}/>
        </div>
       </div>
    </div>
  )
}

export default Mob
