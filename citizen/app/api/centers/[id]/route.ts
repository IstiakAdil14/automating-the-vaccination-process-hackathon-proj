import { NextRequest, NextResponse } from "next/server";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const center = {
    id, name: "Chattogram Central Health Center", address: "Agrabad, Chattogram",
    district: "Chattogram", lat: 22.33, lng: 91.83, phone: "031-XXXXXX",
    hours: "08:00–16:00", walkInAllowed: true, vaccines: ["Covaxin", "Pfizer"], capacity: 200,
  };
  return NextResponse.json(center);
}
