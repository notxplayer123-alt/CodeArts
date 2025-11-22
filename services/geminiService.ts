import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing. Please configure process.env.API_KEY.");
  }
  return new GoogleGenAI({ apiKey });
};

export const analyzeCode = async (code: string, language: string, promptType: 'explain' | 'fix' | 'optimize'): Promise<string> => {
  try {
    const client = getClient();
    let prompt = "";
    
    switch (promptType) {
      case 'explain':
        prompt = `Explain the following ${language} code concisely. Break it down into simple logic steps.`;
        break;
      case 'fix':
        prompt = `Analyze the following ${language} code for bugs or errors. If found, explain them and provide the corrected code. If no errors, suggest a best-practice improvement.`;
        break;
      case 'optimize':
        prompt = `Optimize the following ${language} code for performance and readability. Provide the improved code and explain the changes.`;
        break;
    }

    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `${prompt}\n\nCode:\n\`\`\`${language}\n${code}\n\`\`\``,
      config: {
        systemInstruction: "You are an expert software engineer and code mentor. Your responses should be clear, concise, and helpful for developers.",
      }
    });

    return response.text || "No response generated.";
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return `Error connecting to AI: ${error.message}. Please ensure your API key is valid.`;
  }
};
