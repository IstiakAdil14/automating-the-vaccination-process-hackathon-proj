import { NextRequest, NextResponse } from "next/server";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ userId: string }> }) {
  const { userId } = await params;
  const card = {
    userId,
    name: "Istiak Adil",
    nid: "XXXX-XXXX-XXXX",
    verified: true,
    qrCode: `VX-2026-${userId}-001`,
    doses: [
      { id: "d1", date: "2025-01-10", center: "Chattogram Central Health Center", vaccineType: "Covaxin", batchNumber: "CVX-2025-001", staffName: "Dr. Rahman" },
      { id: "d2", date: "2025-02-14", center: "Chattogram Central Health Center", vaccineType: "Covaxin", batchNumber: "CVX-2025-002", staffName: "Dr. Rahman" },
    ],
  };
  return NextResponse.json(card);
}
