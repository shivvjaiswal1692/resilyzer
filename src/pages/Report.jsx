import React, { useEffect, useState } from 'react'

export default function Report() {

    function extract() {

        let input = localStorage.getItem('input')

        console.log(input)

        input = JSON.parse(input)

        console.log(input)

        input = input.replace(/```json/g, "").replace(/```/g, "")

        input = JSON.parse(input)

        console.log(input)


        console.log(typeof input, "input res type")

        setData({
            score: input.score,
            positives: input.positives,
            negatives: input.negatives,
            analysis: input.analysis
        })
    }

    const [data, setData] = useState({
        score: '',
        positives: [],
        negatives: [],
        analysis: ''
    })



    useEffect(() => {
        extract()
    }, [])


    return (
        <div className='bg-white text-white h-screen p-4'>
            <div className='m-auto p-6  w-[50%] font-bold font-bold text-6xl text-center bg-white text-blue-700 rounded-2xl '>
                Report
            </div>
            <div className='m-10 flex flex-col md:flex-row justify-around text-black items-center'>
                <div className='w-full md:w-[30%] h-full m-2 bg-blue-200 rounded-full p-12 border-2 text-center flex flex-col justify-center items-center'>

                    <h1 className='font-bold text-center'>Total Marks</h1>
                    <p className='text-center text-md md:text-7xl'>
                        {data.score}/100
                    </p>
                </div>


                <div className='w-full md:w-[70%] flex flex-col gap-4'>
                    <div className='w-full p-6 rounded-4xl bg-green-300 alias:overflow-scroll'>
                        <h1 className='font-bold text-center text-lg mb-3'>
                            Positives
                        </h1>

                        <ul className='list-disc ml-8 text-left'>
                            {
                                data.positives.map((val, index) => (
                                    <li key={index}>{val}</li>
                                ))
                            }
                        </ul>
                    </div>




                    <div className='bg-red-500 w-full p-6 rounded-4xl alias:overflow-scroll'>
                        <h1 className='font-bold text-center text-lg mb-3'>
                            Negatives
                        </h1>

                        <ul className='list-disc ml-8 text-left'>
                            {
                                data.negatives.map((val, index) => (
                                    <li key={index}>{val}</li>
                                ))
                            }
                        </ul>
                    </div>
                </div>
            </div>
            <div className='text-black w-full text-center mt-10 px-10 pb-10'>
                <h1 className='font-bold text-center text-lg mb-6'>
                    Detailed Analysis
                </h1>

                <p className='font-medium'>
                    {data.analysis}
                </p>
            </div>
        </div>
    )
}
