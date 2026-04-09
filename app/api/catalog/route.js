import { NextResponse } from "next/server";
import { getCatalog } from "../../../lib/server/store-db";

export async function GET() {
  const catalog = await getCatalog();
  return NextResponse.json({ catalog });
}
