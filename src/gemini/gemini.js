import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });



export async function gemini(input, setError) {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-3.8-flash",
            contents: `
You are an expert AI evaluator analyzing the candidate's interview or test performance.

Input details:
${input}

Your task:
Generate a structured and personalized performance report based on the candidate's response.

Evaluate the candidate on:
1. Accuracy of the answer
2. Clarity of explanation
3. Confidence and communication
4. Technical depth
5. Understanding of the topic
6. Problem-solving ability
7. Overall quality of the response

Scoring logic:
- Give an overall score from 0 to 100.
- Consider accuracy, clarity, confidence, technical depth, and understanding.
- Be fair and specific.
- Do not give a high score without sufficient evidence.
- Do not give a low score without explaining the weaknesses.
- Avoid generic statements.
- Focus only on the information provided in the candidate's response.
- Keep the tone professional but slightly motivating.

Positives:
- Identify the candidate's strongest points.
- Provide concise and specific bullet points.
- Mention good technical understanding, reasoning, communication, or approach when demonstrated.

Negatives:
- Identify the candidate's weaknesses or areas that need improvement.
- Provide concise and specific bullet points.
- Do not criticize anything that is not supported by the candidate's response.

Analysis:
- Provide a detailed paragraph explaining the reasoning behind the score.
- Explain what the candidate did well.
- Explain what could be improved.
- Mention specific technical or conceptual gaps when present.
- Give practical insight into how the candidate can improve.

Output format:
Return ONLY a valid JSON object.
Do NOT include markdown.
Do NOT include code fences.
Do NOT include any extra text before or after the JSON.

The JSON must follow exactly this structure:

{
  "score": 78,
  "positives": [
    "Good understanding of React fundamentals",
    "Clear explanation of the approach"
  ],
  "negatives": [
    "Needs stronger backend API knowledge",
    "Could explain the reasoning in greater technical depth"
  ],
  "analysis": "The candidate demonstrated a good understanding of the core concepts and explained the approach clearly. However, the response could be improved by providing more technical depth and discussing implementation details."
}

Important:
- "score" must be a number between 0 and 100.
- "positives" must be an array of concise strings.
- "negatives" must be an array of concise strings.
- "analysis" must be a detailed string.
- Return valid JSON only.
`
        });

        return response.text;
    }
    catch (error) {
        setError("An error occured")
    }
}