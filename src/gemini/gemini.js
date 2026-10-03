import { GoogleGenAI, createPartFromUri } from "@google/genai";
import mammoth from "mammoth";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY
});

const responseSchema = {
  type: "object",
  properties: {

    score: {
      type: "integer",
      description: "Overall resume score from 0 to 100."
    },

    atsScore: {
      type: "integer",
      description: "ATS compatibility score from 0 to 100."
    },

    technicalSkillsScore: {
      type: "integer",
      description: "Technical skills score from 0 to 100."
    },

    projectsScore: {
      type: "integer",
      description: "Projects quality score from 0 to 100."
    },

    experienceScore: {
      type: "integer",
      description: "Work experience score from 0 to 100."
    },

    educationScore: {
      type: "integer",
      description: "Education score from 0 to 100."
    },

    formattingScore: {
      type: "integer",
      description: "Resume formatting and readability score from 0 to 100."
    },

    roleFitScore: {
      type: "integer",
      description: "How well the resume matches the selected target job role, from 0 to 100."
    },

    positives: {
      type: "array",
      items: {
        type: "string"
      }
    },

    negatives: {
      type: "array",
      items: {
        type: "string"
      }
    },

    missingKeywords: {
      type: "array",
      items: {
        type: "string"
      }
    },

    recommendedSkills: {
      type: "array",
      items: {
        type: "string"
      }
    },

    suggestedImprovements: {
      type: "array",
      items: {
        type: "string"
      }
    },

    jobRoleAnalysis: {
      type: "string"
    },

    analysis: {
      type: "string"
    }
  },

  required: [
    "score",
    "atsScore",
    "technicalSkillsScore",
    "projectsScore",
    "experienceScore",
    "educationScore",
    "formattingScore",
    "roleFitScore",
    "positives",
    "negatives",
    "missingKeywords",
    "recommendedSkills",
    "suggestedImprovements",
    "jobRoleAnalysis",
    "analysis"
  ]
};

async function generateWithRetry(request, maxRetries = 3) {

  for (let attempt = 0; attempt <= maxRetries; attempt++) {

    try {

      return await ai.models.generateContent(request);

    } catch (error) {

      const status =
        error?.status ||
        error?.code ||
        error?.error?.code;

      const message =
        error?.message || "";

      const isRetryable =
        status === 503 ||
        status === 429 ||
        status === 500 ||
        message.includes("UNAVAILABLE") ||
        message.includes("high demand") ||
        message.includes("overloaded");

      if (!isRetryable || attempt === maxRetries) {
        throw error;
      }

      const delay =
        Math.pow(2, attempt) * 2000;

      console.log(
        `Gemini temporarily unavailable. Retrying in ${delay / 1000}s...`
      );

      await new Promise((resolve) => {
        setTimeout(resolve, delay);
      });
    }
  }
}


const prompt = (targetRole) => `
You are an expert AI resume evaluator and professional technical recruiter.

The candidate has provided a resume.

Target Job Role:
${targetRole}

Your task is to perform a comprehensive resume analysis specifically for this target job role.

Evaluate the resume objectively based ONLY on the information present in the resume.

IMPORTANT:
- Do not invent experience, skills, projects, education or achievements.
- Do not assume skills that are not present.
- Be specific and practical.
- Scores must be integers from 0 to 100.
- A score should reflect the actual quality of the resume.
- The target job role must strongly influence the role-fit analysis, missing keywords and recommended skills.

Evaluate the following:

1. Overall Resume Score
2. ATS Score
3. Technical Skills Score
4. Projects Score
5. Experience Score
6. Education Score
7. Resume Formatting Score
8. Target Job Role Fit Score

ATS SCORE:
Consider:
- ATS-friendly structure
- Standard section headings
- Keyword usage
- Readability
- Formatting
- Skills relevance
- Avoidance of problematic formatting
- Relevance to the target job role

TECHNICAL SKILLS SCORE:
Evaluate:
- Programming languages
- Frameworks
- Libraries
- Databases
- Cloud technologies
- AI/ML technologies
- Developer tools
- Relevance to target role

PROJECTS SCORE:
Evaluate:
- Technical complexity
- Relevance
- Real-world usefulness
- Technologies used
- Problem-solving
- Impact
- Measurable results
- Project descriptions
- Links/demo/GitHub availability when applicable

EXPERIENCE SCORE:
Evaluate:
- Internships
- Work experience
- Technical responsibilities
- Achievements
- Relevance to target role
- Measurable impact

If the candidate has limited professional experience, evaluate their available experience fairly.

EDUCATION SCORE:
Evaluate:
- Degree
- Relevant coursework
- Academic achievements
- Certifications
- Educational relevance to target role

FORMATTING SCORE:
Evaluate:
- Structure
- Section organization
- Consistency
- Readability
- Typography
- ATS compatibility
- Professional presentation

MISSING KEYWORDS:
Identify important technical keywords, tools, concepts or skills expected for the target job role that are missing or insufficiently represented in the resume.

RECOMMENDED SKILLS:
Recommend skills that would make the candidate more competitive for the target job role.

SUGGESTED IMPROVEMENTS:
Give specific actions the candidate should take to improve the resume.

Examples:
- Add measurable impact
- Improve project descriptions
- Add GitHub links
- Add deployment links
- Remove irrelevant content
- Improve technical keywords
- Add relevant certifications
- Rewrite weak bullet points
- Fix formatting problems

JOB ROLE ANALYSIS:
Explain:
- How well the resume matches the target job role
- Which parts of the resume support the role
- Which areas are weak
- Which skills are missing
- What the candidate should prioritize for this role

POSITIVES:
Give concise and specific strengths.

NEGATIVES:
Give concise and specific weaknesses.

DETAILED ANALYSIS:
Provide a detailed professional analysis of the entire resume.

Return ONLY valid JSON matching the provided schema.
`;


async function waitForFileProcessing(fileName) {

  let file = await ai.files.get({
    name: fileName
  });

  while (file.state === "PROCESSING") {

    console.log("PDF is still processing...");

    await new Promise((resolve) => {
      setTimeout(resolve, 2000);
    });

    file = await ai.files.get({
      name: fileName
    });
  }

  if (file.state === "FAILED") {
    throw new Error("Gemini failed to process the uploaded PDF.");
  }

  return file;
}


export async function gemini(
  input,
  file,
  targetRole,
  setError
) {

  try {

    let response;

    // -----------------------------
    // TEXT INPUT
    // -----------------------------

    if (!file) {

      if (!input.trim()) {
        setError("Please paste your resume or upload a file.");
        return null;
      }

      response = await generateWithRetry({

        model: "gemini-3.8-flash",

        contents: `${prompt(targetRole)}

Resume:
${input}`,

        config: {
          responseMimeType: "application/json",
          responseSchema: responseSchema
        }

      });

      return response.text;
    }


    // -----------------------------
    // PDF INPUT
    // -----------------------------

    if (file.type === "application/pdf") {

      console.log("Uploading PDF:", file.name);

      const uploadedFile = await ai.files.upload({

        file: file,

        config: {
          displayName: file.name,
          mimeType: "application/pdf"
        }

      });

      console.log("Uploaded file:", uploadedFile);

      const processedFile =
        await waitForFileProcessing(uploadedFile.name);

      console.log("Processed file:", processedFile);

      if (!processedFile.uri) {
        throw new Error(
          "Gemini did not return a file URI."
        );
      }

      const filePart = createPartFromUri(
        processedFile.uri,
        processedFile.mimeType || "application/pdf"
      );

      response = await generateWithRetry({

        model: "gemini-3.8-flash",

        contents: [
          filePart,
          {
            text: prompt(targetRole)
          }
        ],

        config: {
          responseMimeType: "application/json",
          responseSchema: responseSchema
        }

      });

      return response.text;
    }


    // -----------------------------
    // DOCX INPUT
    // -----------------------------

    if (
      file.type ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {

      console.log("Reading DOCX:", file.name);

      const arrayBuffer =
        await file.arrayBuffer();

      const result =
        await mammoth.extractRawText({
          arrayBuffer: arrayBuffer
        });

      const resumeText = result.value;

      if (!resumeText.trim()) {
        throw new Error(
          "Could not extract text from the DOCX file."
        );
      }

      response = await generateWithRetry({

        model: "gemini-3.8-flash",

        contents: `${prompt(targetRole)}

Resume:
${resumeText}`,

        config: {
          responseMimeType: "application/json",
          responseSchema: responseSchema
        }

      });

      return response.text;
    }


    // -----------------------------
    // TXT INPUT
    // -----------------------------

    if (file.type === "text/plain") {

      const resumeText = await file.text();

      response = await generateWithRetry({

        model: "gemini-3.8-flash",

        contents: `${prompt(targetRole)}

Resume:
${resumeText}`,

        config: {
          responseMimeType: "application/json",
          responseSchema: responseSchema
        }

      });

      return response.text;
    }


    // -----------------------------
    // UNSUPPORTED FILE
    // -----------------------------

    throw new Error(
      "Unsupported file format. Please upload PDF, DOCX or TXT."
    );


  } catch (error) {

    console.error(
      "Gemini API Error:",
      error
    );

    if (
  error?.status === 503 ||
  error?.code === 503 ||
  error?.message?.includes("high demand") ||
  error?.message?.includes("UNAVAILABLE")
) {

  setError(
    "Gemini is temporarily busy. Please try again in a moment."
  );

} else {

  setError(
    error?.message ||
    "An error occurred while analyzing the resume."
  );

}

    return null;
  }
}