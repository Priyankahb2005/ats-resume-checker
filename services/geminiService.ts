
import { GoogleGenAI, Type } from "@google/genai";
import { ATSAnalysis } from "../types";

export const analyzeResume = async (resumeText: string, jobDescription: string): Promise<ATSAnalysis> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  const systemInstruction = `
    You are a professional Applicant Tracking System (ATS) used by Fortune 500 companies. 
    Evaluate the provided resume text against the job description.
    Focus on:
    1. Keyword matching with job description.
    2. Presence of standard sections (Education, Skills, Experience, Projects).
    3. Use of strong action verbs.
    4. Formatting simplicity (detecting if text seems like it comes from tables or complex layouts).
    5. Quantifiable achievements (numbers, percentages, metrics).
    6. Overall ATS readability.
    
    Return a detailed JSON response.
  `;

  const prompt = `
    JOB DESCRIPTION:
    ${jobDescription}

    RESUME TEXT:
    ${resumeText}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: {
              type: Type.INTEGER,
              description: "ATS score out of 100",
            },
            strengths: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of things the resume does well",
            },
            weaknesses: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of areas for improvement or errors",
            },
            missingKeywords: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Specific industry keywords found in the job description but not in the resume",
            },
            suggestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Actionable tips to increase the score",
            },
          },
          required: ["score", "strengths", "weaknesses", "missingKeywords", "suggestions"],
        },
      },
    });

    if (!response.text) {
      throw new Error("Empty response from AI");
    }

    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};
