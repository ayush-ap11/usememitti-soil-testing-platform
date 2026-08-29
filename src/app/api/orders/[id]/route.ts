import { NextResponse } from "next/server";
import { getOrder, updateOrder } from "@/lib/mock/store";
import { z } from "zod";

const updateSchema = z.object({
  packageType: z.enum(["BASIC", "COMPREHENSIVE", "PH_MICRO", "CUSTOM"]).optional(),
  serviceOption: z.enum(["ON_SITE", "PICKUP"]).optional().nullable(),
  scheduledSlot: z.string().datetime().optional().nullable(),
  selectedSteps: z.array(z.string()).optional(),
  addOns: z.array(z.string()).optional(),
  paymentMethod: z.enum(["UPI", "CASH_ON_SERVICE"]).optional().nullable(),
  paymentStatus: z.enum(["PENDING", "PAID", "FAILED"]).optional(),
  status: z.enum(["DRAFT", "PENDING", "CONFIRMED", "CANCELLED"]).optional(),
  price: z.string().optional(),
});

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const orderId = parseInt(id, 10);

  if (isNaN(orderId)) {
    return NextResponse.json({ error: "Invalid order ID" }, { status: 400 });
  }

  const order = getOrder(orderId);
  if (!order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  return NextResponse.json({ order });
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const orderId = parseInt(id, 10);

  if (isNaN(orderId)) {
    return NextResponse.json({ error: "Invalid order ID" }, { status: 400 });
  }

  const body = await request.json();
  const parsed = updateSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid order data", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const updateData: Record<string, unknown> = {};
  if (parsed.data.packageType !== undefined)
    updateData.packageType = parsed.data.packageType;
  if (parsed.data.serviceOption !== undefined)
    updateData.serviceOption = parsed.data.serviceOption;
  if (parsed.data.scheduledSlot !== undefined)
    updateData.scheduledSlot = parsed.data.scheduledSlot
      ? new Date(parsed.data.scheduledSlot)
      : null;
  if (parsed.data.selectedSteps !== undefined)
    updateData.selectedSteps = parsed.data.selectedSteps;
  if (parsed.data.addOns !== undefined)
    updateData.addOns = parsed.data.addOns;
  if (parsed.data.paymentMethod !== undefined)
    updateData.paymentMethod = parsed.data.paymentMethod;
  if (parsed.data.paymentStatus !== undefined)
    updateData.paymentStatus = parsed.data.paymentStatus;
  if (parsed.data.status !== undefined)
    updateData.status = parsed.data.status;
  if (parsed.data.price !== undefined)
    updateData.price = parsed.data.price;

  const order = updateOrder(orderId, updateData);

  if (!order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  return NextResponse.json({ order });
}
