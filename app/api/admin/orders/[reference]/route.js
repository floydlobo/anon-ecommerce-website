import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_COOKIE_NAME, isValidAdminSession } from "../../../../../lib/auth";
import { updateOrder } from "../../../../../lib/server/store-db";

async function requireAdmin() {
  const cookieStore = await cookies();
  return isValidAdminSession(cookieStore.get(ADMIN_COOKIE_NAME)?.value);
}

export async function PATCH(request, { params }) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { reference } = await params;
  const payload = await request.json();

  const order = await updateOrder(reference, (current) => ({
    ...current,
    status: payload.status ?? current.status,
    paymentStatus: payload.paymentStatus ?? current.paymentStatus
  }));

  if (!order) {
    return NextResponse.json({ error: "Order not found." }, { status: 404 });
  }

  return NextResponse.json({ order });
}
