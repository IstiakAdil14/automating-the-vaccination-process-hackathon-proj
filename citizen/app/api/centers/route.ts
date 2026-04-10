import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const lat = searchParams.get("lat");
  const lng = searchParams.get("lng");
  const radius = searchParams.get("radius");
  // TODO: query DB with geo-filter if lat/lng/radius provided
  const centers = [
    { id: "c1", name: "Chattogram Central Health Center", address: "Agrabad, Chattogram", district: "Chattogram", lat: 22.33, lng: 91.83, phone: "031-XXXXXX", hours: "08:00–16:00", walkInAllowed: true, vaccines: ["Covaxin", "Pfizer"], capacity: 200 },
    { id: "c2", name: "Dhaka North City Health Center", address: "Gulshan, Dhaka", district: "Dhaka", lat: 23.79, lng: 90.41, phone: "02-XXXXXXX", hours: "08:00–14:00", walkInAllowed: false, vaccines: ["Moderna", "AstraZeneca"], capacity: 150 },
  ];
  return NextResponse.json(centers);
}
