import React, { useState } from 'react'
import { gemini } from '../gemini/gemini'
import { useNavigate } from 'react-router-dom'

export default function Input() {

  const navigate = useNavigate();

  const [input, setInput] = useState("");
  const [file, setFile] = useState(null);

  const [targetRole, setTargetRole] =
    useState("AI/ML Engineer");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState(null);


  function handleFileChange(e) {

    const selectedFile =
      e.target.files[0];

    if (!selectedFile) {
      return;
    }

    setFile(selectedFile);
    setError(null);
  }


  async function submit() {

    setError(null);

    if (!input.trim() && !file) {

      setError(
        "Please paste your resume or upload a file."
      );

      return;
    }

    setLoading(true);

    const res = await gemini(
      input,
      file,
      targetRole,
      setError
    );

    setLoading(false);

    if (!res) {
      return;
    }


    try {

      const parsedResult =
        JSON.parse(res);

      localStorage.setItem(
        'input',
        JSON.stringify(parsedResult)
      );

      localStorage.setItem(
        'targetRole',
        targetRole
      );

      navigate('/report');

    } catch (error) {

      console.error(
        "JSON parsing error:",
        error
      );

      setError(
        "The AI returned an invalid analysis. Please try again."
      );
    }
  }


  return (

    <div className='flex items-center justify-center flex-col pb-16'>


      {/* Target Job Role */}

      <div className='w-[90vw] md:w-[60vw] mb-6'>

        <label className='block font-bold text-blue-700 mb-2 text-lg'>
          Target Job Role
        </label>

        <input
          type="text"
          value={targetRole}
          onChange={(e) =>
            setTargetRole(e.target.value)
          }
          placeholder="e.g. AI/ML Engineer"
          className='border-2 border-blue-500 rounded-2xl p-4 w-full outline-none focus:ring-2 focus:ring-blue-300'
        />

        <p className='text-sm text-gray-500 mt-2'>
          Enter the role you are applying for so Resilyzer can tailor the analysis.
        </p>

      </div>


      {/* Resume Text */}

      <textarea

        name="userInput"

        id="userInput"

        value={input}

        onChange={(e) =>
          setInput(e.target.value)
        }

        placeholder="Paste your resume here..."

        className="border-4 p-10 font-light rounded-4xl border-blue-500 w-[90vw] h-[30vh] text-center"

      ></textarea>


      <div className='font-bold text-xl my-4'>
        OR
      </div>


      {/* File Upload */}

      <label
        htmlFor="resume-upload"
        className='border-2 border-dashed border-blue-500 w-[90vw] md:w-[45vw] h-28 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:bg-blue-50 transition'
      >

        <div className='text-blue-600 font-bold text-lg'>
          📄 Upload Resume
        </div>

        <div className='text-sm text-gray-500'>
          PDF, DOCX or TXT
        </div>

        <input
          id="resume-upload"
          type="file"
          accept=".pdf,.docx,.txt"
          onChange={handleFileChange}
          className='hidden'
        />

      </label>


      {/* Selected File */}

      {file && (

        <div className='mt-4 text-blue-700 font-medium'>

          Selected: {file.name}

        </div>

      )}


      {/* Error */}

      {error && (

        <div className='p-6 rounded-4xl text-red-900 text-center text-lg max-w-[90vw]'>
          {error}
        </div>

      )}


      {/* Analyze Button */}

      <button

        onClick={submit}

        className='m-4 p-4 px-8 rounded-2xl bg-blue-500 text-white hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed'

        disabled={loading}

      >

        {loading
          ? "Analyzing Resume..."
          : "Analyze"}

      </button>


    </div>
  )
}