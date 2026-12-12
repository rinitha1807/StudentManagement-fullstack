
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

// Convert text to embedding
export const createEmbedding = async (text, taskType) => {

    const response = await ai.models.embedContent({
        model: "gemini-embedding-001",
        contents: text,
        config: {
            taskType: taskType
        }
    });

    return response.embeddings[0].values;
};

// Generate answer using Gemini
export const generateAnswer = async (question, context) => {

    const response = await ai.models.generateContent({
        model: "gemini-3.8-flash",
        contents: `
            Answer using only the following document information.

            Document:
            ${context}

            Question:
            ${question}

            If the answer is not available,
            say "Answer not found in the uploaded document."
        `
    });

    return response.text;
};
