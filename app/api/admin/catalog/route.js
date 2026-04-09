import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_COOKIE_NAME, isValidAdminSession } from "../../../../lib/auth";
import {
  createCatalogProduct,
  getCatalog,
  updateCatalog
} from "../../../../lib/server/store-db";

function cleanText(value, maxLength = 160) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

function toPositiveNumber(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

function cleanImagePath(value) {
  const path = cleanText(value, 255);
  return path.startsWith("/assets/images/") ? path : "";
}

function sanitizeProductInput(product) {
  const name = cleanText(product?.name, 120);
  const slug =
    cleanText(product?.slug, 160) ||
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  const image = cleanImagePath(product?.image);

  return {
    id: cleanText(product?.id, 160),
    slug,
    name,
    category: cleanText(product?.category, 80),
    brand: cleanText(product?.brand, 80),
    type: cleanText(product?.type, 80),
    badge: cleanText(product?.badge, 80),
    description: cleanText(product?.description, 400),
    image,
    price: toPositiveNumber(product?.price),
    oldPrice: toPositiveNumber(product?.oldPrice),
    inventory: cleanText(product?.inventory || "In stock", 40),
    featured: Number(product?.featured) || 0,
    summary: cleanText(product?.description, 220),
    features: Array.isArray(product?.features)
      ? product.features.map((feature) => cleanText(feature, 80)).filter(Boolean).slice(0, 4)
      : ["Store-ready", "Editable in admin", "Server catalog entry"],
    gallery: [image].filter(Boolean)
  };
}

async function requireAdmin() {
  const cookieStore = await cookies();
  return isValidAdminSession(cookieStore.get(ADMIN_COOKIE_NAME)?.value);
}

export async function GET() {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const catalog = await getCatalog();
  return NextResponse.json({ catalog });
}

export async function PATCH(request) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const payload = await request.json();

  if (payload?.action === "inventory") {
    const catalog = await updateCatalog((current) =>
      current.map((product) =>
        product.id === payload.productId
          ? { ...product, inventory: payload.inventory }
          : product
      )
    );

    return NextResponse.json({ catalog });
  }

  if (payload?.action === "remove") {
    const catalog = await updateCatalog((current) =>
      current.filter((product) => product.id !== payload.productId)
    );

    return NextResponse.json({ catalog });
  }

  if (payload?.action === "update") {
    const nextProduct = sanitizeProductInput(payload.product);

    if (!payload.productId || !nextProduct.name || !nextProduct.category || !nextProduct.brand || !nextProduct.image) {
      return NextResponse.json({ error: "Invalid product payload." }, { status: 400 });
    }

    const catalog = await updateCatalog((current) =>
      current.map((product) =>
        product.id === payload.productId
          ? {
              ...product,
              id: product.id,
              slug: nextProduct.slug || product.slug,
              name: nextProduct.name,
              category: nextProduct.category,
              brand: nextProduct.brand,
              type: nextProduct.type,
              badge: nextProduct.badge,
              description: nextProduct.description,
              summary: nextProduct.summary,
              image: nextProduct.image,
              price: nextProduct.price,
              oldPrice: nextProduct.oldPrice,
              gallery: [
                nextProduct.image,
                ...(product.gallery || []).filter((image) => image !== nextProduct.image)
              ].slice(0, 3)
            }
          : product
      )
    );

    return NextResponse.json({ catalog });
  }

  return NextResponse.json({ error: "Unsupported action." }, { status: 400 });
}

export async function POST(request) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const payload = await request.json();

  const nextProduct = sanitizeProductInput(payload);

  if (!nextProduct.name || !nextProduct.category || !nextProduct.brand || !nextProduct.image) {
    return NextResponse.json({ error: "Invalid product payload." }, { status: 400 });
  }

  const product = await createCatalogProduct({
    ...nextProduct,
    id: nextProduct.id || `${nextProduct.slug}-${Date.now()}`
  });
  return NextResponse.json({ product }, { status: 201 });
}
