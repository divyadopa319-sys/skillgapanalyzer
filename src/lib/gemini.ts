import { GoogleGenAI, Type, Schema } from "@google/genai";
import type { AnalysisResult } from "./analyzer";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

const systemPrompt = `You are an expert technical recruiter and resume analyzer. Your task is to analyze a candidate's resume against one or more job descriptions and provide a detailed, structured skill gap analysis.

CRITICAL INSTRUCTIONS:
1. You MUST return ONLY a valid JSON object. Do not include any markdown tags (like \`\`\`json), no introductory text, and no trailing text.
2. The JSON object MUST perfectly match this TypeScript interface:
{
  "overallScore": number, // 0-100 overall match percentage
  "executiveSummary": string, // A detailed 3-4 sentence paragraph explaining the candidate's exact fit, strengths, and missing gaps based strictly on the provided text.
  "categoryScores": [ // Categorize all skills found into logical tech categories 
    {
      "category": string, // E.g., "Frontend", "Backend", "Soft Skills"
      "resumeScore": number, // count
      "jobScore": number, // count
      "matchPercent": number // 0-100
    }
  ],
  "matchedSkills": string[], // exact string names
  "missingSkills": string[], // exact string names
  "resumeSkills": string[], // exact string names
  "jobSkills": string[], // exact string names
  "recommendations": [
    {
      "skill": string,
      "courses": [
        { "title": string, "platform": string, "url": string }
      ]
    }
  ]
}

3. Be SPECIFIC to the user's provided resume. Provide a detailed, brutally honest \`executiveSummary\` explaining exactly why they received their score, what their key strengths are, and what their major gaps are. If they have no matching skills, overallScore should be 0. Do not invent skills they don't have. If the resume is completely unrelated, be harsh but accurate.`;

const responseSchema: Schema = {
    type: Type.OBJECT,
    properties: {
        overallScore: { type: Type.INTEGER, description: "0-100 overall match percentage" },
        executiveSummary: { type: Type.STRING, description: "A detailed 3-4 sentence explanation of the candidate's overall fit, their main strengths, and primary gaps." },
        categoryScores: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    category: { type: Type.STRING, description: "Logical tech category (e.g. Frontend, Soft Skills)" },
                    resumeScore: { type: Type.INTEGER, description: "Number of skills found in resume" },
                    jobScore: { type: Type.INTEGER, description: "Number of skills required by job" },
                    matchPercent: { type: Type.INTEGER, description: "0-100 percentage" }
                },
                required: ["category", "resumeScore", "jobScore", "matchPercent"]
            }
        },
        matchedSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
        missingSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
        resumeSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
        jobSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
        recommendations: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    skill: { type: Type.STRING },
                    courses: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                title: { type: Type.STRING },
                                platform: { type: Type.STRING },
                                url: { type: Type.STRING }
                            },
                            required: ["title", "platform", "url"]
                        }
                    }
                },
                required: ["skill", "courses"]
            }
        }
    },
    required: ["overallScore", "executiveSummary", "categoryScores", "matchedSkills", "missingSkills", "resumeSkills", "jobSkills", "recommendations"]
};

export async function analyzeResumeWithGemini(resumeText: string, jobDescriptions: string[]): Promise<AnalysisResult> {
    if (!apiKey || apiKey.trim() === "") {
        throw new Error("Gemini API key is not configured in the environment variables.");
    }

    const ai = new GoogleGenAI({ apiKey: apiKey.trim() });

    const combinedJD = jobDescriptions.join("\\n\\n---\\n\\n");

    const prompt = `Please analyze the following resume against the provided job description(s).
  
### Job Description(s):
${combinedJD}

### Resume:
${resumeText}
`;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                systemInstruction: systemPrompt,
                responseMimeType: "application/json",
                responseSchema: responseSchema,
                temperature: 0.1 // Low temperature to prefer analytical, deterministic matching over creativity
            }
        });

        let responseText = response.text;
        if (!responseText) {
            throw new Error("Empty response received from Gemini.");
        }

        // Clean up any potential markdown formatting
        responseText = responseText.replace(/```json/gi, '').replace(/```/g, '').trim();

        // Attempt to parse the JSON response. 
        const result: AnalysisResult = JSON.parse(responseText);
        return result;

    } catch (error) {
        console.error("Error analyzing resume with Gemini:", error);
        throw error;
    }
}
