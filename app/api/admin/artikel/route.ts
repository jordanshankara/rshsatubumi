import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { slugify } from "@/lib/slugify";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const articles = await prisma.article.findMany({
    orderBy: { updatedAt: "desc" },
    include: {
      author: { select: { name: true } },
      categories: { select: { id: true, name: true } },
    },
  });

  return NextResponse.json(articles);
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => null);
  if (!body?.title || !body?.content) {
    return NextResponse.json({ error: "Judul dan konten wajib diisi." }, { status: 400 });
  }

  const baseSlug = body.slug?.trim() ? slugify(body.slug) : slugify(body.title);
  const slug = await uniqueSlug(baseSlug);
  const isPublish = body.status === "PUBLISHED";

  const article = await prisma.article.create({
    data: {
      title: body.title,
      slug,
      excerpt: body.excerpt ?? "",
      content: body.content,
      coverImage: body.coverImage ?? null,
      status: isPublish ? "PUBLISHED" : "DRAFT",
      publishedAt: isPublish ? new Date() : null,
      authorId: session.id,
      categories: {
        connect: (body.categoryIds ?? []).map((id: number) => ({ id })),
      },
    },
    include: { categories: true },
  });

  return NextResponse.json(article, { status: 201 });
}

async function uniqueSlug(base: string): Promise<string> {
  let slug = base;
  let i = 1;
  while (await prisma.article.findUnique({ where: { slug } })) {
    slug = `${base}-${i++}`;
  }
  return slug;
}
