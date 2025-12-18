import React from 'react'
import {cardHome} from '../components/CardInfo'
import Card from '../components/Card'


export default function Home() {
  return (
    <section className='w-full h-screen bg-gray-900 text-offwhite'>
       <div className="max-w-[1100px] m-auto pt-30 pr-12 space-y-5 text-center">
         <h1 className='text-4xl font-bold'>Best Learning <br />Opportunities</h1>
         <p id='para'>We know how large objects will act, But things on a <br />small scale just do not act that way.</p>

         <div className="btn space-x-7 ">
            <a href="#" className='bg-main border-none rounded-md w-40 inline-block p-2 text-offwhite hover:bg-offmain transition-colors duration-300 '>Get Qoute Now</a>
            <a href="#" className='border-main border w-33 rounded-md text-main p-2 inline-block'>Learn More</a>
         </div>
       </div>

       <div className="card max-w-3/4 m-auto pt-15 flex space-x-5">
        {cardHome.map((card)=>{
          const { id , img , title , description , color , bgColor} = card ; 
          return (
            <Card key={id} img={img} title={title} description={description} color={color} bgColor={bgColor}
            className='' />
          )
        })}
       </div>
    </section>
  )
}
