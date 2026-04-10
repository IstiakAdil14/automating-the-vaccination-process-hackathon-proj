import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");

  const faqs = [
    { id: "1", category: "booking", question: "How do I book a vaccination appointment?", answer: "Go to Book Appointment, search for a center, select a slot, and confirm." },
    { id: "2", category: "booking", question: "Can I book for a family member?", answer: "Yes. Add the family member under Family, then book from their card." },
    { id: "3", category: "vaccine-safety", question: "Are the vaccines safe?", answer: "All vaccines are approved by DGDA and WHO." },
    { id: "4", category: "vaccine-card", question: "How do I get my digital vaccine card?", answer: "It is auto-generated after vaccination. Find it under Vaccine Card." },
    { id: "5", category: "technical", question: "The app is not loading. What should I do?", answer: "Try refreshing or clearing cache. Contact support at 16789." },
  ];

  const filtered = category ? faqs.filter((f) => f.category === category) : faqs;
  return NextResponse.json(filtered);
}
