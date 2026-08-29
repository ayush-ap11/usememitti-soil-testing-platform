import { NextResponse } from "next/server";
import { createOrder, getOrders } from "@/lib/mock/store";
import { z } from "zod";

const createSchema = z.object({
  plotId: z.number().int().positive(),
  packageType: z.enum(["BASIC", "COMPREHENSIVE", "PH_MICRO", "CUSTOM"]),
});

export async function GET() {
  return NextResponse.json({ orders: getOrders() });
}

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = createSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid order data", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const order = createOrder({
    farmerId: 1,
    plotId: parsed.data.plotId,
    packageType: parsed.data.packageType,
    serviceOption: null,
    scheduledSlot: null,
    selectedSteps: [],
    addOns: [],
    paymentMethod: null,
    paymentStatus: "PENDING",
    status: "DRAFT",
    price: "0",
  });

  return NextResponse.json({ order }, { status: 201 });
}
