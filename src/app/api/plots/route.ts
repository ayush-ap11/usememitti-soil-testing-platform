import { NextResponse } from "next/server";
import { addPlot, getPlots } from "@/lib/mock/store";
import { z } from "zod";

const plotSchema = z.object({
  name: z.string().min(1).max(255),
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
  sizeAcres: z.coerce.number().positive().optional().nullable(),
  cropHistory: z.string().max(1000).optional().nullable(),
});

export async function GET() {
  return NextResponse.json({ plots: getPlots() });
}

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = plotSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid plot data", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const plot = addPlot({
    farmerId: 1,
    name: parsed.data.name,
    lat: String(parsed.data.lat),
    lng: String(parsed.data.lng),
    sizeAcres:
      parsed.data.sizeAcres && parsed.data.sizeAcres > 0
        ? String(parsed.data.sizeAcres)
        : null,
    cropHistory: parsed.data.cropHistory ?? null,
  });

  return NextResponse.json({ plot }, { status: 201 });
}
