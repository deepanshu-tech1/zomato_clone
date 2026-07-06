import React from 'react';
import mobileImg from "./assets/images/mobile.avif"
import qr from "./assets/images/qr.avif"
import playStore from "./assets/images/playstore.png"
import apple from "./assets/images/apple.png"
import Button from "./Components/Button"

const MobileSec = () => {
  return (
    <div className='flex items-center justify-center w-full h-[120vh]'> 
    <div className=' h-[60%] w-[85%] flex items-center justify-center border border-[#ffcdd2] 

bg-gradient-to-b from-[#fff5f6] via-[#fffafa] to-[#ffe4e6] shadow-[0_10px_40px_rgba(0,0,0,0.08)] rounded-2xl' >
        <div className=' h-full w-[40%]   flex flex-col gap-8  justify-center items-start'>
            <h1 className='text-4xl font-bold'>Download the app now!</h1>
            <p className='text-2xl font-medium opacity-70'>Experience seamless online ordering <br /> only the zomato app</p>
             <div className="flex gap-10 w-full h-[20%] items-center justify-center mt-5"> 
          <Button image={playStore} Uppertext="GET IT ON" invert={false} Lowertext="Google Play"/>
           <Button image={apple} Uppertext="Download on the" invert={true} Lowertext="App Store" />
           </div>
        </div>
        <div className='h-full w-[40%]  relative flex items-end justify-start '> 
            <div className='h-[80%] w-[70%]'>
                <img src={mobileImg} alt="" className='object-cover ' />
            </div>
            <div className='absolute left-18 bottom-5 h-[60%] w-[50%] flex flex-col gap-5'>
                <h2 className='font-medium text-2xl opacity-70'>Scan the qr code <br /> to download the app</h2>
                <div className='h-[50%] w-[70%]'>
                    <img src={qr} alt="" className='object-cover' />
                </div>
            </div>

        </div>
    </div>
      
    </div>
  )
}

export default MobileSec
