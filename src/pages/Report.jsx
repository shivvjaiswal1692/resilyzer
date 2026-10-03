import React, { useEffect, useState } from 'react'

export default function Report() {

  const [data, setData] = useState(null);

  const [targetRole, setTargetRole] =
    useState("Target Role");


  useEffect(() => {

    const storedData =
      localStorage.getItem('input');

    const storedRole =
      localStorage.getItem('targetRole');


    if (storedData) {

      const parsedData =
        JSON.parse(storedData);

      setData(parsedData);

    }


    if (storedRole) {

      setTargetRole(storedRole);

    }

  }, []);


  if (!data) {

    return (

      <div className='min-h-screen flex items-center justify-center text-xl font-bold'>

        No report available.

      </div>

    )

  }


  return (

    <div className='bg-white min-h-screen text-black p-4 md:p-8'>


      {/* Header */}

      <div className='m-auto p-6 w-full md:w-[70%] font-bold text-4xl md:text-6xl text-center bg-white text-blue-700 rounded-2xl'>

        Resume Report

      </div>


      <p className='text-center text-gray-600 mb-8'>

        Analysis for:
        <span className='font-bold text-blue-600 ml-2'>
          {targetRole}
        </span>

      </p>


      {/* Overall Score */}

      <div className='flex justify-center mb-10'>

        <div className='w-full md:w-[35%] bg-blue-200 rounded-3xl p-8 border-2 border-blue-400 text-center'>

          <h1 className='font-bold text-xl mb-3'>
            Overall Score
          </h1>

          <p className='text-6xl md:text-7xl'>
            {data.score}/100
          </p>

        </div>

      </div>


      {/* Score Cards */}

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12'>


        <ScoreCard
          title="ATS Score"
          score={data.atsScore}
        />

        <ScoreCard
          title="Technical Skills"
          score={data.technicalSkillsScore}
        />

        <ScoreCard
          title="Projects"
          score={data.projectsScore}
        />

        <ScoreCard
          title="Experience"
          score={data.experienceScore}
        />

        <ScoreCard
          title="Education"
          score={data.educationScore}
        />

        <ScoreCard
          title="Formatting"
          score={data.formattingScore}
        />

        <ScoreCard
          title="Role Fit"
          score={data.roleFitScore}
        />

      </div>


      {/* Positives and Negatives */}

      <div className='grid grid-cols-1 md:grid-cols-2 gap-5 mb-10'>


        {/* Positives */}

        <ListCard

          title="Positives"

          items={data.positives}

          bg="bg-green-300"

        />


        {/* Negatives */}

        <ListCard

          title="Negatives"

          items={data.negatives}

          bg="bg-red-400"

        />

      </div>


      {/* Keywords */}

      <div className='grid grid-cols-1 md:grid-cols-2 gap-5 mb-10'>


        <ListCard

          title="Missing Keywords"

          items={data.missingKeywords}

          bg="bg-yellow-200"

        />


        <ListCard

          title="Recommended Skills"

          items={data.recommendedSkills}

          bg="bg-purple-200"

        />

      </div>


      {/* Suggested Improvements */}

      <div className='bg-blue-100 rounded-3xl p-6 mb-10'>

        <h2 className='font-bold text-2xl text-blue-700 mb-5'>

          Suggested Resume Improvements

        </h2>

        <ul className='list-disc ml-6 space-y-3'>

          {data.suggestedImprovements.map(
            (item, index) => (

              <li key={index}>
                {item}
              </li>

            )
          )}

        </ul>

      </div>


      {/* Job Role Analysis */}

      <div className='bg-indigo-100 rounded-3xl p-6 mb-10'>

        <h2 className='font-bold text-2xl text-indigo-700 mb-5'>

          Job Role Analysis

        </h2>

        <p className='leading-8'>

          {data.jobRoleAnalysis}

        </p>

      </div>


      {/* Detailed Analysis */}

      <div className='bg-gray-100 rounded-3xl p-6 mb-10'>

        <h2 className='font-bold text-2xl text-gray-800 mb-5 text-center'>

          Detailed Analysis

        </h2>

        <p className='leading-8'>

          {data.analysis}

        </p>

      </div>


    </div>

  )

}


/* -----------------------------
   SCORE CARD
----------------------------- */

function ScoreCard({ title, score }) {

  return (

    <div className='bg-white border-2 border-blue-200 rounded-3xl p-6 shadow-sm'>

      <div className='flex justify-between items-center mb-4'>

        <h2 className='font-bold text-lg'>
          {title}
        </h2>

        <span className='font-bold text-blue-600 text-xl'>
          {score}/100
        </span>

      </div>


      <div className='w-full bg-gray-200 rounded-full h-4'>

        <div
          className='bg-blue-500 h-4 rounded-full'
          style={{
            width: `${score}%`
          }}
        ></div>

      </div>

    </div>

  )

}


/* -----------------------------
   LIST CARD
----------------------------- */

function ListCard({ title, items, bg }) {

  return (

    <div className={`${bg} rounded-3xl p-6`}>

      <h2 className='font-bold text-xl text-center mb-5'>

        {title}

      </h2>

      <ul className='list-disc ml-6 space-y-2'>

        {items.map((item, index) => (

          <li key={index}>
            {item}
          </li>

        ))}

      </ul>

    </div>

  )

}