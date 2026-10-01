import React from 'react'

export default function Input() {
    return (
        <div className='flex items-center justify-center h-[50vh] flex-col'>
            <textarea name="userInput" id="userInput" value="Drag your resume here..." className="border-2 p-4 text-xl font-semibold rounded-2xl bg-blue-500 text-white hover:bg-blue-600 w-[30%] text-center"></textarea>
            <button className='border-2 m-4 p-4 text-xl font-semibold rounded-2xl bg-blue-500 text-white hover:bg-blue-600 w-[10%] text-center'>Analyze</button>

        </div>
    )
}
