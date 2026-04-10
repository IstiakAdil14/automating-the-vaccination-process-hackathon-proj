import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { identifier, otp } = await req.json();
  if (!identifier || !otp) return NextResponse.json({ error: "identifier and otp required" }, { status: 400 });
  // TODO: verify OTP against stored value, create session via NextAuth
  if (otp === "000000") return NextResponse.json({ error: "Invalid OTP" }, { status: 401 });
  return NextResponse.json({ success: true, token: "mock-jwt-token" });
}
