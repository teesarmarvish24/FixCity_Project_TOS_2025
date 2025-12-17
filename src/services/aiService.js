import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = "AIzaSyBlH2i82K5JSerYfQTJVysx7Pw_ekFHwTM"; // ⚠️ REPLACE THIS

const genAI = new GoogleGenerativeAI(API_KEY);

export const analyzeReportWithAI = async (description, location) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const prompt = `
      Act as a civil engineer. Analyze this report: "${description}" at "${location}".
      Return valid JSON only (no markdown):
      {
        "priority": "High/Medium/Low",
        "estimatedCost": "₦45,000",
        "materialBreakdown": "Cement, Sand, Labour",
        "suggestedAction": "Patch immediately",
        "safetyScore": 8
      }
    `;
    const result = await model.generateContent(prompt);
    const text = result.response.text().replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(text);
  } catch (error) {
    console.error("AI Error:", error);
    // Fallback so the demo works even without key
    return {
      priority: "High",
      estimatedCost: "₦60,000 (Est)",
      materialBreakdown: "AI unavailable. Assessment needed.",
      suggestedAction: "Manual Inspection",
      safetyScore: 5
    };
  }
};