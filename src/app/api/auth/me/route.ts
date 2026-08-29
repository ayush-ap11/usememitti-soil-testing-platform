import { NextResponse } from "next/server";
import { getUser } from "@/lib/mock/store";

export async function GET() {
  const user = getUser();
  return NextResponse.json({
    user: {
      id: user.id,
      phone: user.phone,
      name: user.name,
      role: user.role,
      preferredLanguage: user.preferredLanguage,
    },
  });
}
