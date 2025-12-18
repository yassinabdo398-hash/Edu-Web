import React from 'react'

export default function Card({img , title , description , color , bgColor }) {
  return (
    <div  className="bg-white text-black w-[350px] h-43 m-auto p-[20px_16px] rounded-lg  ">
       <div className='w-9 h-6.5 text-center relative rounded-md pt-1 ' style={{backgroundColor:bgColor , color}}>
         <span className=' text-xl inline-block'>{img}</span>
       </div>
        <h1 className='text-2xl font-extrabold mt-3 '>{title}</h1>
        <span className="line" style={{
            width:"100px", height:"2px" , backgroundColor:"#ff9696" , display:"block" , margin:"6px 0px"
        }}></span>
        <p>{description}</p>
        
    </div>
  )
}
