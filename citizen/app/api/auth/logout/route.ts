import { NextResponse } from "next/server";

export async function POST() {
  // TODO: invalidate session via NextAuth signOut
  return NextResponse.json({ success: true });
}
