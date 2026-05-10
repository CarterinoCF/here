import { GoogleGenAI } from "@google/genai";

let aiInstance: any = null;

export const getGeminiInstance = (apiKey: string) => {
  if (!aiInstance && apiKey) {
    aiInstance = new GoogleGenAI({ apiKey });
  }
  return aiInstance;
};

export const generateGamingAdvice = async (apiKey: string, visualDescription: string, userQuery: string) => {
  const ai = getGeminiInstance(apiKey);
  if (!ai) throw new Error("Gemini API key is required");

  const prompt = `
    CURRENT SCREEN CONTEXT: ${visualDescription}
    USER QUERY: ${userQuery}
    
    Act as a professional gaming companion. Use your knowledge and Google Search to provides precise walkthroughs, tips, or secrets based on the current screen context and the user's question.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-latest",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error fetching gaming advice. Please check your API key and connection.";
  }
};
