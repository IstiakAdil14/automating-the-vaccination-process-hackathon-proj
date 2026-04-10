import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const userId = searchParams.get("userId");
  // TODO: query DB for health reports by userId
  const reports = [
    { id: "r1", userId, date: "2025-01-12", symptoms: ["Mild fever", "Arm soreness"], severity: "mild", notes: "Resolved after 2 days.", staffResponse: "Normal post-vaccination reaction." },
  ];
  return NextResponse.json(reports);
}

export async function POST(req: NextRequest) {
  const { userId, symptoms, severity, notes } = await req.json();
  if (!symptoms || !severity)
    return NextResponse.json({ error: "symptoms and severity required" }, { status: 400 });
  // TODO: save report to DB, notify assigned health worker
  return NextResponse.json({ success: true, reportId: "new-report-id" }, { status: 201 });
}
