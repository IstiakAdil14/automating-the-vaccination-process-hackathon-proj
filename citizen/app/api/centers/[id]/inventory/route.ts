import { NextRequest, NextResponse } from "next/server";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const inventory = [
    { vaccine: "Covaxin", stock: 450 },
    { vaccine: "Pfizer", stock: 120 },
  ];
  return NextResponse.json({ centerId: id, inventory });
}
