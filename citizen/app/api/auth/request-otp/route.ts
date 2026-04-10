import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { identifier } = await req.json();
  if (!identifier) return NextResponse.json({ error: "identifier required" }, { status: 400 });
  // TODO: integrate Twilio/SendGrid to send OTP
  console.log(`OTP requested for: ${identifier}`);
  return NextResponse.json({ success: true, message: "OTP sent" });
}
