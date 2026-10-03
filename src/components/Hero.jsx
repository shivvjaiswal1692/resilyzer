import React from 'react'

export default function Hero() {

  return (

    <div className='h-[40vh] text-blue-500 flex justify-center items-center flex-col'>

      <h1 className='font-extrabold text-2xl lg:text-6xl flex justify-center items-center m-8 p-8 flex-col md:flex-row text-center'>

        AI-Powered Resume Analyzer

      </h1>

      <p className='text-md lg:text-lg font-serif rounded-2xl w-[80%] md:w-[40%] text-center text-black'>

        Upload or paste your resume and get an AI-powered analysis tailored to your target job role.

      </p>

    </div>

  )

}