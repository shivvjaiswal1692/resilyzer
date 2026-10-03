import React, { useState } from 'react'
import { gemini } from '../gemini/gemini'
import { useNavigate } from 'react-router-dom'

export default function Input() {
    const navigate = useNavigate();
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    async function submit() {
        setError(null)

        setLoading(true)
        const res = await gemini(input, setError);

        setLoading(false)

        if (!res){
            return;
        }

        localStorage.setItem('input', JSON.stringify(res));
        navigate('/report');
    }

    return (
        <div className='flex items-center justify-center flex-col'>
            <textarea name="userInput" id="userInput" value={input} onChange={(e) => setInput(e.target.value)} className="border-4 p-10 font-light rounded-4xl border-blue-500 w-[90vw] h-[30vh] text-center"></textarea>
            {error && <div
                className=' p-6 rounded-4xl text-red-900 text-xl'
            >
                {error}
            </div>}
            <button onClick={submit} className=' m-4 p-4 rounded-2xl bg-blue-500 text-white hover:bg-blue-600'
                disabled={loading}>
                Analyze
            </button>



        </div>
    );
}
