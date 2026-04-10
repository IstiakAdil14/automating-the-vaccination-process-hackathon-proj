import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const userId = searchParams.get("userId");
  // TODO: query DB for family members by userId
  const members = [
    { id: "f1", userId, name: "Fatema Begum", relation: "Mother", dob: "1965-03-10", vaccinationStatus: "complete" },
    { id: "f2", userId, name: "Rahim Adil", relation: "Father", dob: "1960-07-22", vaccinationStatus: "partial" },
  ];
  return NextResponse.json(members);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { userId, name, relation, dob } = body;
  if (!userId || !name || !relation || !dob)
    return NextResponse.json({ error: "userId, name, relation, dob required" }, { status: 400 });
  // TODO: save to DB, check for duplicate NID
  return NextResponse.json({ success: true, memberId: "new-member-id" }, { status: 201 });
}
