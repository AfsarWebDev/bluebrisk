import React from 'react'

const Title = ({ text1, text2 }) => {
  return (
    <div className='inline-flex gap-2 items-center mb-5'>
      <p className='text-gray-500 text-base sm:text-lg'>{text1}<span className='text-gray-800 font-semibold text-lg sm:text ml-1'>{text2}</span></p>
      <p className='w-8 sm:w-12 h-[1px] sm:h-[2px] bg-gray-700'></p>
    </div>
  )
}

export default Title