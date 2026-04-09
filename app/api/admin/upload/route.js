import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_COOKIE_NAME, isValidAdminSession } from "../../../../lib/auth";

const uploadDir = path.join(process.cwd(), "public", "assets", "images", "uploads");

async function requireAdmin() {
  const cookieStore = await cookies();
  return isValidAdminSession(cookieStore.get(ADMIN_COOKIE_NAME)?.value);
}

function sanitizeFilename(name) {
  return name.replace(/[^a-zA-Z0-9._-]/g, "-").replace(/-+/g, "-");
}

export async function POST(request) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const formData = await request.formData();
  const file = formData.get("file");

  if (!(file instanceof File) || file.size === 0) {
    return NextResponse.json({ error: "No file uploaded." }, { status: 400 });
  }

  const extension = path.extname(file.name || "").toLowerCase();
  const allowedExtensions = new Set([".jpg", ".jpeg", ".png", ".webp"]);

  if (!allowedExtensions.has(extension)) {
    return NextResponse.json(
      { error: "Only .jpg, .jpeg, .png, and .webp files are allowed." },
      { status: 400 }
    );
  }

  await fs.mkdir(uploadDir, { recursive: true });

  const filename = `${Date.now()}-${sanitizeFilename(file.name || `upload${extension}`)}`;
  const outputPath = path.join(uploadDir, filename);
  const bytes = Buffer.from(await file.arrayBuffer());

  await fs.writeFile(outputPath, bytes);

  return NextResponse.json({
    path: `/assets/images/uploads/${filename}`
  });
}
