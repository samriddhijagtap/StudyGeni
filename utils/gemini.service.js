import {
  GoogleGenerativeAI,
  HarmCategory,
  HarmBlockThreshold,
} from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

const generationConfig = {
  temperature: 0.9,
  topK: 1,
  topP: 1,
  maxOutputTokens: 2048,
};

const safetySettings = [
  {
    category: HarmCategory.HARM_CATEGORY_HARASSMENT,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
  // ... (add other safety settings as needed)
];

let cachedModel = null;

const getModel = () => {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY is not configured. Cannot generate AI content.'
    );
  }

  if (!cachedModel) {
    const genAI = new GoogleGenerativeAI(apiKey);
    cachedModel = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
    });
  }

  return cachedModel;
};

/**
 * Generates content from the Gemini AI based on a prompt.
 * @param {string} prompt - The prompt to send to the AI.
 * @returns {Promise<string>} - The AI-generated text.
 */
export const generateAiContent = async (prompt) => {
  if (!prompt || typeof prompt !== 'string') {
    throw new Error('A valid prompt string is required to generate AI content.');
  }

  try {
    const model = getModel();
    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig,
      safetySettings,
    });

    const response = result.response;
    return response.text();
  } catch (error) {
    console.error('Error in Gemini AI service:', error);
    throw new Error('Failed to generate AI content');
  }
};