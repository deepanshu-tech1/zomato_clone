import React from 'react'


const Smcard = (props) => {
  return (
   <div className="flex flex-col gap-1.5 p-2 w-28 h-32 rounded-2xl text-[1rem] font-medium  bg-white text-center shadow-[0_0_30px_rgba(0,0,0,0.4)]">

  <div className="w-full h-[80%]">
    <img
      src={props.image}
      alt=""
      className="w-full h-full object-cover rounded-lg"
    />
  </div>

  <p className='opacity-75'>{props.text}</p>

</div>
  )
}

export default Smcard
