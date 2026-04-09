import { NextResponse } from "next/server";
import { createOrder, getOrders } from "../../../lib/server/store-db";

function cleanText(value, maxLength = 160) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

function normalizeOrderPayload(payload) {
  const items = Array.isArray(payload?.items)
    ? payload.items
        .map((item) => ({
          productId: cleanText(item?.productId, 120),
          name: cleanText(item?.name, 160),
          quantity: Math.max(1, Math.floor(Number(item?.quantity) || 0))
        }))
        .filter((item) => item.productId && item.name)
    : [];

  return {
    name: cleanText(payload?.name, 120),
    phone: cleanText(payload?.phone, 32),
    email: cleanText(payload?.email, 160),
    method: cleanText(payload?.method || "WhatsApp", 32),
    status: "Pending review",
    paymentStatus: "Awaiting confirmation",
    subtotal: Number(payload?.subtotal) || 0,
    items
  };
}

export async function GET() {
  const orders = await getOrders();
  return NextResponse.json({ orders });
}

export async function POST(request) {
  const payload = await request.json();
  const normalizedOrder = normalizeOrderPayload(payload);

  if (!normalizedOrder.name || !normalizedOrder.phone || normalizedOrder.items.length === 0) {
    return NextResponse.json(
      { error: "Invalid order payload." },
      { status: 400 }
    );
  }

  const savedOrder = await createOrder(normalizedOrder);
  return NextResponse.json({ order: savedOrder }, { status: 201 });
}
