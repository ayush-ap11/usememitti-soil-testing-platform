import { NextResponse } from "next/server";
import { addOrderPhoto, getOrderPhotos } from "@/lib/mock/store";
import { z } from "zod";

const photoSchema = z.object({
  url: z.string().min(1),
  lat: z.number().optional().nullable(),
  lng: z.number().optional().nullable(),
  stepId: z.string().optional().nullable(),
  capturedBy: z.enum(["farmer_pre_upload", "agent_live"]),
});

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const orderId = parseInt(id, 10);

  if (isNaN(orderId)) {
    return NextResponse.json({ error: "Invalid order ID" }, { status: 400 });
  }

  const body = await request.json();
  const parsed = photoSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid photo data", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const photo = addOrderPhoto(orderId, {
    url: parsed.data.url,
    lat: parsed.data.lat != null ? String(parsed.data.lat) : null,
    lng: parsed.data.lng != null ? String(parsed.data.lng) : null,
    stepId: parsed.data.stepId ?? null,
    capturedBy: parsed.data.capturedBy,
  });

  return NextResponse.json({ photo }, { status: 201 });
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const orderId = parseInt(id, 10);

  if (isNaN(orderId)) {
    return NextResponse.json({ error: "Invalid order ID" }, { status: 400 });
  }

  return NextResponse.json({ photos: getOrderPhotos(orderId) });
}
