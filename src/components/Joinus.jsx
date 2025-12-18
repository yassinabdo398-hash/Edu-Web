import React from 'react'

export default function Joinus() {
  return (
    <section className='w-full bg-gray-800 text-offwhite mt-20' id='joinUs'>
        <div className='w-[80%] m-auto p-10 space-y-6 text-center '>
           <span className='text-blue-300 text-md inline-block'>Practice advice</span>
           <h1 className='text-4xl font-bold'>JOIN US</h1>
           <p className='text-lg'>Have question or need assistance? Reach out to us through our team <br />
           we are here to help and ensure you have the best esperience possible.
           </p>

           <div className='w-[70%] ml-56 flex items-center mt-7 relative'>
            <input type="text" placeholder='Your Email..' className= ' bg-white w-full pl-3 h-12 outline-0 mr-30 placeholder:text-gray-900 placeholder-shown:text-gray-900 placeholder:opacity-40 text-gray-900 p-2 rounded-lg' />
            <button className='bg-blue-500 w-30 rounded-r-lg p-2 absolute right-25 h-12 hover:bg-blue-600 transition-colors duration-200 cursor-pointer '>Subscribe</button>
           </div>
        </div>
    </section>
  )
}
