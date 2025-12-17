
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateCourseOutline = async (title: string, description: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Eres un experto en educación de video. Genera un temario de 3 lecciones para un curso llamado "${title}". Descripción: ${description}. Devuelve solo el JSON con el formato: { "lessons": [{ "title": "string", "duration": "string", "description": "string" }] }`,
      config: {
        responseMimeType: "application/json"
      }
    });
    const text = response.text;
    if (!text) return null;
    return JSON.parse(text);
  } catch (error) {
    console.error("Error generating outline:", error);
    return null;
  }
};
