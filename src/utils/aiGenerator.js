import { GoogleGenerativeAI } from '@google/generative-ai';

export const generateAIText = async (weakKeys, apiKey) => {
    if (!apiKey) {
        console.warn("No API key provided for AI generation");
        return null;
    }

    try {
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const keysString = weakKeys.length > 0
            ? `focusing heavily on these letters: ${weakKeys.join(', ')}`
            : "focusing on common typing patterns";

        const prompt = `Generate a standard typing practice text (about 40-50 words). 
    The text should be coherent, readable sentences, ${keysString}. 
    Do NOT include any introduction, explanations, markdown, or numbering. 
    Just output the plain text for typing practice.
    Ensure it contains a mix of common words and words using the target letters.`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Clean up text: remove newlines, extra spaces
        return text.replace(/\s+/g, ' ').trim();
    } catch (error) {
        console.error("AI Text Generation Failed:", error);
        return null; // Fallback to normal text
    }
};
