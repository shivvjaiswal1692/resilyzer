import { formidable } from "formidable";
import fs from "node:fs/promises";
import { GoogleGenAI } from "@google/genai";
import mammoth from "mammoth";

export const config = {
  api: {
    bodyParser: false,
  },
};

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});


const responseSchema = {
  type: "object",
  properties: {
    score: { type: "integer" },
    atsScore: { type: "integer" },
    technicalSkillsScore: { type: "integer" },
    projectsScore: { type: "integer" },
    experienceScore: { type: "integer" },
    educationScore: { type: "integer" },
    formattingScore: { type: "integer" },
    roleFitScore: { type: "integer" },

    positives: {
      type: "array",
      items: { type: "string" },
    },

    negatives: {
      type: "array",
      items: { type: "string" },
    },

    missingKeywords: {
      type: "array",
      items: { type: "string" },
    },

    recommendedSkills: {
      type: "array",
      items: { type: "string" },
    },

    suggestedImprovements: {
      type: "array",
      items: { type: "string" },
    },

    jobRoleAnalysis: {
      type: "string",
    },

    analysis: {
      type: "string",
    },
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
    "analysis",
  ],
};


function prompt(targetRole) {
  return `
You are an expert ATS resume analyzer and technical recruiter.

Analyze the provided resume specifically for the target job role:

${targetRole}

Evaluate:

1. ATS compatibility
2. Technical skills
3. Projects
4. Experience
5. Education
6. Resume formatting
7. Overall role fit
8. Missing keywords
9. Recommended skills
10. Resume improvements

Scores must be from 0 to 100.

Be realistic and specific.

Return ONLY valid JSON matching the provided response schema.
`;
}


async function waitForFileProcessing(fileName) {

  let file = await ai.files.get({
    name: fileName,
  });

  while (file.state?.toString() === "PROCESSING") {

    await new Promise((resolve) =>
      setTimeout(resolve, 2000)
    );

    file = await ai.files.get({
      name: fileName,
    });
  }

  if (file.state?.toString() === "FAILED") {
    throw new Error("Gemini failed to process the uploaded file.");
  }

  return file;
}


async function generateWithRetry(request, maxRetries = 3) {

  let lastError;

  for (let attempt = 0; attempt < maxRetries; attempt++) {

    try {

      return await ai.models.generateContent(request);

    } catch (error) {

      lastError = error;

      const message =
        error?.message?.toLowerCase() || "";

      const retryable =
        error?.status === 503 ||
        error?.status === 429 ||
        error?.status === 500 ||
        error?.code === 503 ||
        message.includes("high demand") ||
        message.includes("unavailable") ||
        message.includes("overloaded");

      if (!retryable || attempt === maxRetries - 1) {
        throw error;
      }

      const delay =
        2000 * Math.pow(2, attempt);

      await new Promise((resolve) =>
        setTimeout(resolve, delay)
      );
    }
  }

  throw lastError;
}


export default async function handler(req, res) {

  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {

    return res.status(405).json({
      error: "Method not allowed",
    });

  }


  let uploadedPath = null;

  try {

    const form = formidable({
      maxFileSize: 3.5 * 1024 * 1024,
      keepExtensions: true,
      multiples: false,
    });


    const [fields, files] =
      await form.parse(req);


    const input =
      Array.isArray(fields.input)
        ? fields.input[0]
        : fields.input || "";


    const targetRole =
      Array.isArray(fields.targetRole)
        ? fields.targetRole[0]
        : fields.targetRole || "General";


    if (
      targetRole.length > 150
    ) {

      return res.status(400).json({
        error: "Target job role is too long.",
      });

    }


    const resumeFile =
      Array.isArray(files.resume)
        ? files.resume[0]
        : files.resume;


    let contents = [];


    /*
      FILE UPLOAD
    */

    if (resumeFile) {

      uploadedPath = resumeFile.filepath;

      const originalName =
        resumeFile.originalFilename || "";

      const extension =
        originalName
          .split(".")
          .pop()
          .toLowerCase();


      if (extension === "pdf") {

        const uploaded =
          await ai.files.upload({
            file: uploadedPath,
            config: {
              mimeType: "application/pdf",
            },
          });


        const processed =
          await waitForFileProcessing(
            uploaded.name
          );


        contents = [
          {
            fileData: {
              mimeType: processed.mimeType,
              fileUri: processed.uri,
            },
          },
          {
            text: prompt(targetRole),
          },
        ];

      }


      else if (extension === "docx") {

        const result =
          await mammoth.extractRawText({
            path: uploadedPath,
          });

        contents = [
          {
            text:
              prompt(targetRole) +
              "\n\nRESUME:\n" +
              result.value,
          },
        ];

      }


      else if (extension === "txt") {

        const text =
          await fs.readFile(
            uploadedPath,
            "utf8"
          );

        contents = [
          {
            text:
              prompt(targetRole) +
              "\n\nRESUME:\n" +
              text,
          },
        ];

      }


      else {

        return res.status(400).json({
          error:
            "Unsupported file type. Please upload PDF, DOCX or TXT.",
        });

      }

    }


    /*
      PASTED RESUME
    */

    else if (input.trim()) {

      if (input.length > 50000) {

        return res.status(400).json({
          error:
            "Resume text is too long.",
        });

      }

      contents = [
        {
          text:
            prompt(targetRole) +
            "\n\nRESUME:\n" +
            input,
        },
      ];

    }


    else {

      return res.status(400).json({
        error:
          "Please paste your resume or upload a file.",
      });

    }


    const response =
      await generateWithRetry({
        model: "gemini-3.8-flash",
        contents,
        config: {
          responseMimeType: "application/json",
          responseSchema,
        },
      });


    const result =
      response.text;


    return res.status(200).json({
      result,
    });


  } catch (error) {

    console.error(
      "Resume analysis error:",
      error
    );


    const message =
      error?.message?.toLowerCase() || "";


    if (
      message.includes("high demand") ||
      message.includes("unavailable") ||
      error?.status === 503 ||
      error?.status === 429
    ) {

      return res.status(503).json({
        error:
          "Gemini is temporarily busy. Please try again in a moment.",
      });

    }


    return res.status(500).json({
      error:
        "An error occurred while analyzing the resume.",
    });

  }


  finally {

    if (uploadedPath) {

      try {

        await fs.unlink(uploadedPath);

      } catch {

        // Ignore cleanup errors

      }

    }

  }

}