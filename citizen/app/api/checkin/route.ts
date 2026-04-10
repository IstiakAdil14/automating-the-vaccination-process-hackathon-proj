import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { identifier, centerId, familyMemberId, vaccineType } = await req.json();
  if (!identifier || !centerId)
    return NextResponse.json({ error: "identifier and centerId required" }, { status: 400 });
  // TODO: verify identity, check for duplicates, generate queue token
  const token = {
    id: `token-${Date.now()}`,
    tokenNumber: Math.floor(Math.random() * 100) + 1,
    centerId,
    userId: identifier,
    estimatedWait: 25,
    status: "waiting",
  };
  return NextResponse.json({ success: true, token }, { status: 201 });
}
