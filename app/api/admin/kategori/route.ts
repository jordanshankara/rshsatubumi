import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
    include: { _count: { select: { articles: true } } },
  });

  return NextResponse.json(categories);
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => null);
  if (!body?.name?.trim()) {
    return NextResponse.json({ error: "Nama kategori wajib diisi." }, { status: 400 });
  }

  const name = body.name.trim();
  const existing = await prisma.category.findUnique({ where: { name } });
  if (existing) return NextResponse.json(existing);

  const category = await prisma.category.create({ data: { name } });
  return NextResponse.json(category, { status: 201 });
}
