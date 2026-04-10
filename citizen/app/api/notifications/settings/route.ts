import { NextRequest, NextResponse } from "next/server";

export async function PUT(req: NextRequest) {
  const { preferences } = await req.json();
  // TODO: update notification preferences in DB for the authenticated user
  return NextResponse.json({ success: true, preferences });
}
