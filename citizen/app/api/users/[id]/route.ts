import { NextRequest, NextResponse } from "next/server";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return NextResponse.json({
    id, name: "Istiak Adil", nid: "XXXX-XXXX-XXXX",
    phone: "+8801XXXXXXXXX", dob: "1995-06-15", address: "Agrabad, Chattogram", role: "citizen",
  });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json();
  return NextResponse.json({ success: true, id, ...body });
}
