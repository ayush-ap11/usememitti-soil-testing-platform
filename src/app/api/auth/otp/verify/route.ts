import { NextResponse } from "next/server";
import { getUser, updateUser } from "@/lib/mock/store";
import { isValidIndianMobile } from "@/lib/validation";

const DEMO_CODE = "1234";

export async function POST(request: Request) {
  const body = await request.json();
  const rawPhone = String(body.phone ?? "");
  const code = String(body.code ?? "").trim();

  if (!isValidIndianMobile(rawPhone)) {
    return NextResponse.json(
      { error: "Invalid mobile number" },
      { status: 400 }
    );
  }

  if (code !== DEMO_CODE) {
    return NextResponse.json({ error: "Invalid OTP" }, { status: 400 });
  }

  const phone = `+91${rawPhone.replace(/\D/g, "")}`;
  let user = getUser();

  // If the logged-in phone differs from the mock user, update the mock user phone.
  if (user.phone !== phone) {
    user = updateUser({ phone });
  }

  return NextResponse.json({
    success: true,
    user: {
      id: user.id,
      phone: user.phone,
      name: user.name,
      role: user.role,
      preferredLanguage: user.preferredLanguage,
    },
    isNew: false,
  });
}
