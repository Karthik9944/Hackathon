
import { GoogleGenAI, Type } from "@google/genai";

// Initialize Gemini API using named parameter and process.env.API_KEY directly
const getAIClient = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeWaterImage = async (base64Image: string) => {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        { inlineData: { data: base64Image.split(',')[1], mimeType: 'image/jpeg' } },
        { text: "Examine this water sample or container residue. Identify contamination signatures (e.g., textile dyes, industrial chromium). Return JSON: { contaminants: [{name, level, hazard_rating (0-10)}], overall_intensity: (0-100), medical_risk: string, tamil_name: string }." }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          contaminants: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                level: { type: Type.STRING },
                hazard_rating: { type: Type.NUMBER }
              },
              required: ["name", "level", "hazard_rating"]
            }
          },
          overall_intensity: { type: Type.NUMBER },
          medical_risk: { type: Type.STRING },
          tamil_name: { type: Type.STRING }
        },
        required: ["contaminants", "overall_intensity", "medical_risk"]
      }
    }
  });

  return JSON.parse(response.text);
};

export const interpretTestStrip = async (base64Image: string) => {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        { inlineData: { data: base64Image.split(',')[1], mimeType: 'image/jpeg' } },
        { text: "Analyze this chemical test strip. Identify the colors on each pad and map them to concentrations (pH, Nitrates, Chromium, Lead). Return JSON: { ph: number, nitrates: number, chromium: number, lead: number, confidence: number }." }
      ]
    },
    config: { 
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          ph: { type: Type.NUMBER },
          nitrates: { type: Type.NUMBER },
          chromium: { type: Type.NUMBER },
          lead: { type: Type.NUMBER },
          confidence: { type: Type.NUMBER }
        },
        required: ["ph", "nitrates", "chromium", "lead", "confidence"]
      }
    }
  });
  return JSON.parse(response.text);
};

export const draftLegalPetition = async (data: any, lang: string) => {
  const ai = getAIClient();
  const prompt = `Generate a formal legal petition for a community group in Erode, Tamil Nadu. Data: ${JSON.stringify(data)}. 
  Cite: The Water (Prevention and Control of Pollution) Act, 1974. 
  Address: Tamil Nadu Pollution Control Board (TNPCB). 
  Language: ${lang === 'ta' ? 'Tamil' : lang === 'hi' ? 'Hindi' : 'English'}.
  Tone: Urgent, forensic, and evidence-backed. Include a section for signatures.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
    config: { thinkingConfig: { thinkingBudget: 4000 } }
  });

  return response.text;
};

export const getCorrelationInsights = async (waterData: any[], healthData: any[]) => {
  const ai = getAIClient();
  const prompt = `Correlate this water quality data: ${JSON.stringify(waterData)} with these health cases: ${JSON.stringify(healthData)}. Provide a high-confidence summary of probable causes and urgent health advisories.`;
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt
  });
  return response.text;
};
