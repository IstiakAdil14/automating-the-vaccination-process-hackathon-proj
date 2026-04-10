import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const userId = searchParams.get("userId");
  const limit = Number(searchParams.get("limit")) || 50;
  // TODO: query DB for notifications by userId
  const notifications = [
    { id: "n1", userId, type: "reminder", title: "Appointment Reminder", message: "Your appointment is on 12 May 2026 at 10:30 AM.", read: false, createdAt: "2026-05-10T08:00:00Z" },
    { id: "n2", userId, type: "broadcast", title: "New Vaccine Available", message: "Booster doses now available at all centers.", read: true, createdAt: "2026-05-08T10:00:00Z" },
  ];
  return NextResponse.json(notifications.slice(0, limit));
}
