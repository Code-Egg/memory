import { GoogleGenAI, Type } from "@google/genai";

const apiKey = process.env.API_KEY || '';

export const generateThemeCards = async (topic: string, pairCount: number): Promise<string[]> => {
  if (!apiKey) {
    throw new Error("API Key is missing. Cannot generate theme.");
  }

  const ai = new GoogleGenAI({ apiKey });

  // Mobile Flash is fast and good for lists
  const modelId = 'gemini-2.5-flash';

  const prompt = `Generate a list of ${pairCount} distinct, visually clear emojis that strictly represent the theme: "${topic}". 
  Do not include similar looking emojis. Return the result as a JSON array of strings.`;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    
    const emojis = JSON.parse(text);
    return emojis.slice(0, pairCount);
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
