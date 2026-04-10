import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest, { params }: { params: Promise<{ userId: string }> }) {
  const { userId } = await params;
  const formData = await req.formData();
  const file = formData.get("file") as File | null;
  if (!file) return NextResponse.json({ error: "file required" }, { status: 400 });
  // TODO: process with Tesseract.js, extract dose info, save to DB under userId
  return NextResponse.json({ success: true, userId, extracted: {} });
}
