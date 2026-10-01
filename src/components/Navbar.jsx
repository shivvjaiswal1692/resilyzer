import React from 'react'

export default function Navbar() {
  return (
    <div className= 'h-6 p-10 m-5 flex items-center justify-between font-medium text-xl rounded-2xl text-blue-500 bg-blue-100'>
        <div className='font-extrabold text-3xl text-blue-700'>Resilyzer</div>
        <div>
            <p className='border-2 p-2 rounded-2xl bg-blue-500 text-white hover:bg-blue-600'>
                Powered By Gemini
            </p>
        </div>
    </div>
  )
}
