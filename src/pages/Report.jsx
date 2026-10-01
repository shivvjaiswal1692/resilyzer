import React from 'react'

export default function Report() {
    return (
        <div className='bg-blue-400 text-white h-screen p-4'>
            <div className='m-auto p-6  w-[50%] font-bold font-bold text-6xl text-center bg-white text-blue-700 rounded-2xl'>
                Report
            </div>
            <div className='h-[20%] m-auto flex justify-around  text-black'>
                <div className='w-[50%] h-full m-2 bg-white'>
                    Total Marks
                </div>
                <div className='w-[50%] h-full m-2 bg-white'>
                    <div>Positive</div>
                    <div>Negative</div>
                </div>
            </div>
        </div>
    )
}
