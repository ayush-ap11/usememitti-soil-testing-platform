import { NextResponse } from "next/server";
import { updateUser } from "@/lib/mock/store";
import { z } from "zod";

const profileSchema = z.object({
  name: z.string().min(1).max(255),
  village: z.string().max(255).optional().nullable(),
  district: z.string().max(255).optional().nullable(),
  state: z.string().max(255).optional().nullable(),
  preferredLanguage: z.enum(["en", "hi"]).optional(),
});

export async function PATCH(request: Request) {
  const body = await request.json();
  const parsed = profileSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid profile data", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const updated = updateUser({
    name: parsed.data.name,
    village: parsed.data.village ?? null,
    district: parsed.data.district ?? null,
    state: parsed.data.state ?? null,
    preferredLanguage: parsed.data.preferredLanguage ?? "en",
  });

  return NextResponse.json({ user: updated });
}
