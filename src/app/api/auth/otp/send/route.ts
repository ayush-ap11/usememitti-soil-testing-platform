import { NextResponse } from "next/server";
import { isValidIndianMobile } from "@/lib/validation";

export async function POST(request: Request) {
  const body = await request.json();
  const rawPhone = String(body.phone ?? "");

  if (!isValidIndianMobile(rawPhone)) {
    return NextResponse.json(
      { error: "Invalid mobile number" },
      { status: 400 }
    );
  }

  return NextResponse.json({ success: true });
}
