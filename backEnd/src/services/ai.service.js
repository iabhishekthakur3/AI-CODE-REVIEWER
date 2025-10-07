const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_GEMINI_KEY });

const DEFAULT_SYSTEM_INSTRUCTION = "You are an expert code reviewer and software developer. Your task is to carefully analyze the provided code, identify potential issues, suggest improvements, and provide clear solutions. Always aim to make the code more efficient, readable, and maintainable.";

async function generateContent(code) {
  const result = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents : DEFAULT_SYSTEM_INSTRUCTION + code,
  });
  return result.text;
}

module.exports = generateContent
