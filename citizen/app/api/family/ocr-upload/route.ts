import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get("file") as File | null;
  if (!file) return NextResponse.json({ error: "file required" }, { status: 400 });
  // TODO: process image with Tesseract.js OCR and extract name, dob, vaccine info
  return NextResponse.json({ name: "", dob: "", nid: "" });
}
