import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const userId = searchParams.get("userId");
  const upcoming = searchParams.get("upcoming");
  // TODO: query DB for appointments filtered by userId and upcoming status
  const mockAppointments = [
    {
      id: "1", userId, centerId: "c1", centerName: "Chattogram Central Health Center",
      vaccineType: "Covaxin", date: "2026-05-12", time: "10:30",
      status: "upcoming", qrCode: "VX-2026-U1-001",
    },
  ];
  return NextResponse.json(upcoming ? mockAppointments.filter((a) => a.status === "upcoming") : mockAppointments);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { userId, centerId, slot, vaccineType } = body;
  if (!centerId || !slot) return NextResponse.json({ error: "centerId and slot required" }, { status: 400 });
  // TODO: check slot availability, create appointment, send confirmation SMS/email
  return NextResponse.json({ success: true, appointmentId: "new-appt-id" }, { status: 201 });
}
