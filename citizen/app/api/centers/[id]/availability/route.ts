import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { searchParams } = new URL(req.url);
  const date = searchParams.get("date") ?? new Date().toISOString().split("T")[0];
  const slots = [
    { id: "s1", centerId: id, date, time: "09:00", available: 5, total: 20 },
    { id: "s2", centerId: id, date, time: "10:30", available: 12, total: 20 },
    { id: "s3", centerId: id, date, time: "13:00", available: 0, total: 20 },
  ];
  return NextResponse.json(slots);
}
