import React from 'react'

export default function Hero() {
  return (
    <div className='h-[40vh] text-blue-500 flex justify-center items-center flex-col'>
        <h1 className='font-extrabold text-6xl flex justify-center items-center m-8 p-8 '>AI-Powered Resume Analyzer</h1>
        <p className='border-2 p-4 text-xl font-semibold rounded-2xl bg-blue-500 text-white hover:bg-blue-600 w-[30%] text-center'>
                Drag Your Resume Here
            </p>
    </div>
  )
}
