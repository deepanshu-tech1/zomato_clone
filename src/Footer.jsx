import React from 'react'
import playStore from "./assets/images/playstore.png"
import apple from "./assets/images/apple.png"
import Button from "./Components/Button"
const Footer = () => {
  return (
    <div className='h-screen py-30 w-full bg-black text-white flex items-center justify-center'>
        <div className='flex h-[90%] w-[70%] flex-col  '> 
            <h1 className='text-5xl font-bold  mb-10'>Zomato</h1> 
            <div className=' flex   justify-between items-start'>
                <ul className='flex gap-2  flex-col w-[15%]  '>
                    <h1 className='text-2xl font-bold '>
                        eternal
                    </h1>
                    <li>Zomato</li>
                    <li>Blinkit</li>
                    <li>District</li>
                    <li>Hyperpure</li>
                    <li>Feeding India</li>
                    <li>Invertors Relations</li>
                </ul>
                <ul className='flex gap-2  flex-col w-[15%]' >
                    <h1 className='text-2xl font-bold '>for restaurents</h1>
                    <li>Partners with us</li>
                    <li>Apps for you</li>
                    <li>Restaurent</li>
                    <li>Consulting</li>
                </ul>
                <ul className='flex gap-2  flex-col w-[15%]'>
                    <h1 className='text-2xl font-bold '>For Delivery Partner</h1>
                    <li>Partner with us</li>
                    <li> Apps for you</li>
                </ul>
                <ul className='flex gap-2  flex-col w-[15%]'>
                    <h1 className='text-2xl font-bold '>Learn More</h1>
                    <li>Privacy</li>
                    <li>Security</li>
                    <li>Terms of Service</li>
                    <li>Helps and support</li>
                    <li>Report a fraud</li>
                    <li>Blog</li>
                </ul>
                <div className='flex gap-2  flex-col w-[15%]'>
                    <h1 className='text-2xl font-bold '>Social Links</h1>
                    <div className="flex gap-10  w-full    flex-col items-center justify-center mt-5"> 
          <Button image={playStore} Uppertext="GET IT ON" invert={false} Lowertext="Google Play"/>
           <Button image={apple} Uppertext="Download on the" invert={true} Lowertext="App Store" />
           </div>

                </div>
            </div>
            <hr  className='w-full `border-[1px]` opacity-70 mt-28' />
            <p className='opacity-70 text-sm mt-5'>By continuing past this page, you agree to our Terms of Service, Cookie Policy, Privacy Policy and Content Policies. All trademarks are properties of their respective owners <br />
2008-2026 © Zomato™ Ltd. All rights reserved.</p>

        </div>
      
    </div>
  )
}

export default Footer
