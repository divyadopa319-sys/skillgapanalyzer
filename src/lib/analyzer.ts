import { TECHNICAL_SKILLS, SOFT_SKILLS, COURSE_RECOMMENDATIONS } from "./skillsDatabase";

export interface AnalysisResult {
  overallScore: number;
  executiveSummary: string;
  categoryScores: { category: string; resumeScore: number; jobScore: number; matchPercent: number }[];
  matchedSkills: string[];
  missingSkills: string[];
  resumeSkills: string[];
  jobSkills: string[];
  recommendations: { skill: string; courses: { title: string; platform: string; url: string }[] }[];
}

function tokenize(text: string): string[] {
  return text.toLowerCase()
    .replace(/[^a-z0-9+#.\-\/\s]/g, " ")
    .split(/\s+/)
    .filter(t => t.length > 1);
}

function extractSkills(text: string): { technical: Map<string, string[]>; soft: string[]; allSkills: string[] } {
  const lowerText = text.toLowerCase();
  const technical = new Map<string, string[]>();
  const allSkills: string[] = [];

  for (const [category, skills] of Object.entries(TECHNICAL_SKILLS)) {
    const found: string[] = [];
    for (const skill of skills) {
      // Match as whole word or phrase
      const regex = new RegExp(`\\b${skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, "i");
      if (regex.test(lowerText)) {
        found.push(skill);
        allSkills.push(skill);
      }
    }
    if (found.length > 0) {
      technical.set(category, found);
    }
  }

  const soft: string[] = [];
  for (const skill of SOFT_SKILLS) {
    const regex = new RegExp(`\\b${skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, "i");
    if (regex.test(lowerText)) {
      soft.push(skill);
      allSkills.push(skill);
    }
  }

  return { technical, soft, allSkills };
}

function cosineSimilarity(vecA: number[], vecB: number[]): number {
  let dot = 0, magA = 0, magB = 0;
  for (let i = 0; i < vecA.length; i++) {
    dot += vecA[i] * vecB[i];
    magA += vecA[i] * vecA[i];
    magB += vecB[i] * vecB[i];
  }
  const denom = Math.sqrt(magA) * Math.sqrt(magB);
  return denom === 0 ? 0 : dot / denom;
}

export function analyzeResume(resumeText: string, jobDescriptions: string[]): AnalysisResult {
  const combinedJD = jobDescriptions.join(" ");

  const resumeExtraction = extractSkills(resumeText);
  const jobExtraction = extractSkills(combinedJD);

  // Build vocabulary from all skills in both
  const allVocab = new Set([...resumeExtraction.allSkills, ...jobExtraction.allSkills]);
  const vocabArray = Array.from(allVocab);

  // Create vectors
  const resumeVec = vocabArray.map(s => resumeExtraction.allSkills.includes(s) ? 1 : 0);
  const jobVec = vocabArray.map(s => jobExtraction.allSkills.includes(s) ? 1 : 0);

  const overallScore = Math.round(cosineSimilarity(resumeVec, jobVec) * 100);

  // Category-level scoring
  const allCategories = new Set([
    ...resumeExtraction.technical.keys(),
    ...jobExtraction.technical.keys(),
    ...(resumeExtraction.soft.length > 0 || jobExtraction.soft.length > 0 ? ["Soft Skills"] : [])
  ]);

  const categoryScores = Array.from(allCategories).map(category => {
    if (category === "Soft Skills") {
      const rSkills = new Set(resumeExtraction.soft);
      const jSkills = new Set(jobExtraction.soft);
      const allCatSkills = new Set([...rSkills, ...jSkills]);
      const matched = [...allCatSkills].filter(s => rSkills.has(s) && jSkills.has(s)).length;
      return {
        category,
        resumeScore: rSkills.size,
        jobScore: jSkills.size,
        matchPercent: jSkills.size === 0 ? 100 : Math.round((matched / jSkills.size) * 100)
      };
    }
    const rSkills = new Set(resumeExtraction.technical.get(category) || []);
    const jSkills = new Set(jobExtraction.technical.get(category) || []);
    const allCatSkills = new Set([...rSkills, ...jSkills]);
    const matched = [...allCatSkills].filter(s => rSkills.has(s) && jSkills.has(s)).length;
    return {
      category,
      resumeScore: rSkills.size,
      jobScore: jSkills.size,
      matchPercent: jSkills.size === 0 ? 100 : Math.round((matched / jSkills.size) * 100)
    };
  });

  const matchedSkills = vocabArray.filter((_, i) => resumeVec[i] === 1 && jobVec[i] === 1);
  const missingSkills = vocabArray.filter((_, i) => resumeVec[i] === 0 && jobVec[i] === 1);

  // Recommendations
  const recommendations = missingSkills.slice(0, 8).map(skill => {
    const courses = COURSE_RECOMMENDATIONS[skill] || COURSE_RECOMMENDATIONS["default"];
    return { skill, courses };
  });

  return {
    overallScore,
    executiveSummary: "Static analysis does not provide an executive summary. Please use the AI analyzer for detailed feedback.",
    categoryScores,
    matchedSkills,
    missingSkills,
    resumeSkills: resumeExtraction.allSkills,
    jobSkills: jobExtraction.allSkills,
    recommendations
  };
}
