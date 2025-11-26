import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize only if key is present to avoid runtime crashes on init, handled in call
let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

export const generateCreativeDescription = async (title: string, tags: string[]): Promise<string> => {
  if (!ai) {
    console.warn("API Key missing");
    return "API Key não configurada. Adicione sua chave Gemini para gerar descrições.";
  }

  try {
    const prompt = `Crie uma descrição curta, envolvente e sedutora (estilo plataforma de streaming premium) para um conteúdo adulto intitulado "${title}". Tags: ${tags.join(', ')}. O texto deve ser em Português do Brasil. Máximo de 2 frases.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Descrição indisponível no momento.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Não foi possível gerar a descrição via IA no momento.";
  }
};