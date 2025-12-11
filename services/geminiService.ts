import { GoogleGenAI, Type } from "@google/genai";
import { Video } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateVideos = async (query: string, categoryContext: string): Promise<Video[]> => {
  try {
    const model = 'gemini-2.5-flash';
    
    const response = await ai.models.generateContent({
      model: model,
      contents: `Gere uma lista de 8 vídeos infantis fictícios para um aplicativo estilo YouTube Kids.
      Contexto da Categoria: ${categoryContext}.
      Termo de busca (se houver): ${query}.
      
      Os vídeos devem ser seguros, educativos ou divertidos para crianças.
      Crie títulos cativantes em Português.
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING, description: "Unique short ID like 'vid_1'" },
              title: { type: Type.STRING },
              channelName: { type: Type.STRING },
              duration: { type: Type.STRING, description: "Format MM:SS" },
              description: { type: Type.STRING },
              color: { type: Type.STRING, description: "A hex color code suitable for children UI (pastels or brights)" },
              views: { type: Type.STRING, description: "e.g., '1.2M visualizações'" },
              imageSeed: { type: Type.STRING, description: "A single english keyword to use for image generation seed" }
            },
            required: ["id", "title", "channelName", "duration", "description", "color", "views", "imageSeed"]
          }
        }
      }
    });

    const rawData = JSON.parse(response.text || '[]');
    
    // Transform specifically to add the constructed thumbnail URL
    return rawData.map((item: any) => ({
      ...item,
      thumbnailUrl: `https://picsum.photos/seed/${item.imageSeed}/600/400`
    }));

  } catch (error) {
    console.error("Gemini API Error:", error);
    // Return empty array to let UI handle fallback or empty state
    return [];
  }
};