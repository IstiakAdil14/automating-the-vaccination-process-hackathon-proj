import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, nid, phone, dob } = body;
  if (!name || !nid || !phone || !dob)
    return NextResponse.json({ error: "All fields required" }, { status: 400 });
  // TODO: save to MongoDB/PostgreSQL, check for duplicate NID
  return NextResponse.json({ success: true, userId: "new-user-id" }, { status: 201 });
}
