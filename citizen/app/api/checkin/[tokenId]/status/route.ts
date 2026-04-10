import { NextRequest, NextResponse } from "next/server";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ tokenId: string }> }) {
  const { tokenId } = await params;
  return NextResponse.json({
    id: tokenId,
    tokenNumber: 42,
    estimatedWait: 15,
    status: "waiting",
  });
}
