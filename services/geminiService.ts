import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateReplySuggestions = async (keywords: string[], tone: string = 'friendly'): Promise<string[]> => {
  try {
    const prompt = `
      你是一位專業的社群媒體經理。
      請生成 3 個不同、引人入勝且像真人的 Instagram 回覆建議 (繁體中文)。
      
      情境：使用者剛剛在一篇貼文下留言，包含以下關鍵字： "${keywords.join(', ')}".
      目標：以${tone} (友善) 的語氣回覆他們。
      限制：保持在 150 字以內。包含適合 Instagram 的表情符號。請只回傳 JSON 字串陣列。
      
      Output format: Return ONLY a JSON array of strings. Example: ["謝謝！已私訊 ❤️", "請查看您的收件匣！📩", "很高興你喜歡！連結在個人檔案 ✨"]
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      }
    });

    const text = response.text;
    if (!text) return [];
    
    return JSON.parse(text) as string[];
  } catch (error) {
    console.error("Error generating replies:", error);
    return ["謝謝你的留言！請私訊我們以獲得更多資訊。✨"];
  }
};