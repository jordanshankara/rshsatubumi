import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

interface Context {
  params: Promise<{ id: string }>;
}

export async function GET(_req: NextRequest, { params }: Context) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const article = await prisma.article.findUnique({
    where: { id: Number(id) },
    include: {
      author: { select: { name: true } },
      categories: { select: { id: true, name: true } },
    },
  });

  if (!article) return NextResponse.json({ error: "Tidak ditemukan." }, { status: 404 });
  return NextResponse.json(article);
}

export async function PUT(req: NextRequest, { params }: Context) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const body = await req.json().catch(() => null);
  if (!body?.title || !body?.content) {
    return NextResponse.json({ error: "Judul dan konten wajib diisi." }, { status: 400 });
  }

  const existing = await prisma.article.findUnique({ where: { id: Number(id) } });
  if (!existing) return NextResponse.json({ error: "Tidak ditemukan." }, { status: 404 });

  if (session.role === "EDITOR" && existing.authorId !== session.id) {
    return NextResponse.json({ error: "Tidak diizinkan." }, { status: 403 });
  }

  const wasPublished = existing.status === "PUBLISHED";
  const isPublish = body.status === "PUBLISHED";

  const article = await prisma.article.update({
    where: { id: Number(id) },
    data: {
      title: body.title,
      excerpt: body.excerpt ?? "",
      content: body.content,
      coverImage: body.coverImage ?? null,
      status: isPublish ? "PUBLISHED" : "DRAFT",
      publishedAt: isPublish && !wasPublished ? new Date() : existing.publishedAt,
      categories: {
        set: (body.categoryIds ?? []).map((cid: number) => ({ id: cid })),
      },
    },
    include: { categories: true },
  });

  return NextResponse.json(article);
}

export async function DELETE(_req: NextRequest, { params }: Context) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const existing = await prisma.article.findUnique({ where: { id: Number(id) } });
  if (!existing) return NextResponse.json({ error: "Tidak ditemukan." }, { status: 404 });

  if (session.role === "EDITOR" && existing.authorId !== session.id) {
    return NextResponse.json({ error: "Tidak diizinkan." }, { status: 403 });
  }

  await prisma.article.delete({ where: { id: Number(id) } });
  return NextResponse.json({ ok: true });
}
