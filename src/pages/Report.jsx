import React from 'react'

export default function Report() {
    return (
        <div className='bg-white text-white h-screen p-4'>
            <div className='m-auto p-6  w-[50%] font-bold font-bold text-6xl text-center bg-white text-blue-700 rounded-2xl '>
                Report
            </div>
            <div className='h-[30vh] m-10 flex justify-around text-black items-center'>
                <div className='w-[30%] h-full m-2 bg-blue-200 rounded-full p-12 border-2'>

                    <h1 className='font-bold text-center'>Total Marks</h1>
                    <p className='text-center text-7xl'>
                        30/100
                    </p>


                </div>
                <div className='w-[70%] h-full m-2 flex flex-col justify-center items-stretch rounded-4xl bg-green-300'>
                    <div className='w-full h-[50%] rounded-4xl'>
                        <h1 className='font-bold text-center text-lg'>Positives</h1>
                        <p className='text-center text-md'>
                            These are the positive aspects of the report.
                        </p>
                    </div>
                    <div className='bg-red-500 w-full h-[50%] rounded-4xl'>
                        <h1 className='font-bold text-center text-lg'>Negative</h1>
                        <p className='text-center text-md'>
                            These are the negative aspects of the report.
                        </p>
                    </div>
                </div>
            </div>
            <div className='text-black w-full text-center h-[40%]'>
                <h1 className='font-bold text-center text-lg m-6'>Detailed Analysis</h1>
                <p className='font-medium'>This is a sample report by gemini.</p>

            </div>
        </div>
    )
}
