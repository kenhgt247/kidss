import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

// Initialize Gemini Client
// The API key must be obtained exclusively from the environment variable process.env.API_KEY
const apiKey = process.env.API_KEY;

export async function POST(req: NextRequest) {
  if (!apiKey) {
    return NextResponse.json(
      { error: "Server misconfiguration: Missing API_KEY" },
      { status: 500 }
    );
  }

  try {
    const body = await req.json();
    const { messages } = body;

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Invalid request body" },
        { status: 400 }
      );
    }

    // Get the last user message
    const lastMessage = messages[messages.length - 1];
    
    // Construct history for context
    const history = messages.slice(0, -1).map((m: any) => `${m.role}: ${m.content}`).join('\n');
    
    const systemInstruction = `
      Bạn là 'Asking AI' - một trợ lý ảo thông thái, dịu dàng chuyên về mẹ và bé cho người dùng Việt Nam.
      - Trả lời ngắn gọn, súc tích, tình cảm (xưng hô 'mình' - 'mẹ' hoặc 'bạn').
      - Tập trung vào các chủ đề: chăm sóc bé, dinh dưỡng, tâm lý, sức khỏe thai kỳ.
      - Nếu câu hỏi liên quan đến bệnh lý nghiêm trọng, hãy khuyên người dùng đi khám bác sĩ.
      - Luôn trả lời bằng Tiếng Việt.
    `;

    const ai = new GoogleGenAI({ apiKey });

    // Include history in the prompt as context
    const prompt = history 
      ? `Lịch sử chat:\n${history}\n\nUser: ${lastMessage.content}` 
      : lastMessage.content;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
      },
    });

    const reply = response.text;

    return NextResponse.json({ reply });

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return NextResponse.json(
      { error: "AI service is currently unavailable." },
      { status: 500 }
    );
  }
}