import React from 'react'

export default function SectionHeader({title , description}) {
  return (
    <div className='space-y-2.5'>
        <span className='text-blue-500 text-sm inline-block'>Practice advice</span>
        <h1 className='font-extrabold text-2xl'>{title}</h1>
        <p className='text-md text-gray-400'>{description}</p>
    </div>
  )
}
