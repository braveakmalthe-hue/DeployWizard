import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateDeploymentHelp = async (
  userQuery: string,
  chatHistory: { role: 'user' | 'model'; parts: { text: string }[] }[]
): Promise<string> => {
  if (!apiKey) {
    return "API Key is missing. Please ensure process.env.API_KEY is set.";
  }

  try {
    const model = 'gemini-2.5-flash';
    const systemInstruction = `You are a Senior DevOps Engineer and React Specialist. 
    Your goal is to help users troubleshoot errors when deploying React (Vite/TypeScript) applications to GitHub Pages.
    Be concise, technical, and friendly. 
    Common issues include: missing base URL, incorrect package.json homepage, build failures, or git permission errors.
    If the user asks about something unrelated to deployment or coding, politely steer them back to the topic.`;

    // Convert internal chat history format to Gemini API format if needed, 
    // but for a simple helper, we might just use the messages directly.
    // Here we will use a chat session for context awareness.
    
    const chat = ai.chats.create({
      model,
      config: {
        systemInstruction,
        thinkingConfig: { thinkingBudget: 0 } // Disable thinking for faster responses on simple queries
      },
      history: chatHistory
    });

    const response = await chat.sendMessage({ message: userQuery });
    return response.text || "I couldn't generate a response. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I encountered an error while processing your request. Please check your connection or API key.";
  }
};
