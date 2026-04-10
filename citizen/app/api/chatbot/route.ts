import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { message, userId } = await req.json();
  if (!message) return NextResponse.json({ error: "message required" }, { status: 400 });

  // TODO: call OpenAI API with vaccination-specific system prompt
  // const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  // const completion = await openai.chat.completions.create({ ... });

  const replies: Record<string, string> = {
    book: "To book an appointment, go to Book Appointment, search for a center near you, and select an available slot.",
    card: "Your digital vaccine card is available under the Vaccine Card section. You can download it as a PDF.",
    family: "You can add family members under the Family section and book appointments on their behalf.",
    side: "To report a side effect, go to Health Tracker and fill in the symptom report form.",
  };

  const lower = message.toLowerCase();
  const reply =
    Object.entries(replies).find(([key]) => lower.includes(key))?.[1] ??
    "I can help you with booking appointments, vaccine cards, family management, and health tracking. What do you need help with?";

  return NextResponse.json({ reply });
}
