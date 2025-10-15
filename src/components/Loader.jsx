import React from 'react'

const Loader = () => {
  return (
    <div className='flex flex-col items-center justify-center py-8'>
        <div className='h-8 w-8 border-4 border-gray-500 border-t-blue-500 rounded-full animate-spin'></div>
        <p className='mt-2 font-semibold text-gray-500'>Loading...</p>
    </div>
  )
}

export default Loader