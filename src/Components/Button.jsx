import React from 'react'

const button = (props) => {
  return (
    <div className='h-max w-max border-none'>
          <button type="" className='flex gap-1 h-[50px] w-[200px] bg-black text-white rounded-xl border-[2px] border-white cursor-pointer'> 
               <div className='border-none'> <img src={props.image}  className={`${props.invert ? "brightness-0 invert" : ""} h-full w-20 border-none rounded-xl`}/></div>
               <div className='flex flex-col text-start items-center justify-center gap-0 border-none'>
                <h2 className='font-normal opacity-60 text-sm '>{props.Uppertext}</h2>
               <h1 className='text-xl font-medium opacity-80'>{props.Lowertext}</h1></div>
              </button>
      
    </div>
  )
}

export default button
