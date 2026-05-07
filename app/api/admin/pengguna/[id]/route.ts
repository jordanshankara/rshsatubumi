import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import bcrypt from "bcryptjs";

interface Context {
  params: Promise<{ id: string }>;
}

export async function PUT(req: NextRequest, { params }: Context) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await req.json().catch(() => null);
  if (!body?.name || !body?.username) {
    return NextResponse.json({ error: "Nama dan username wajib diisi." }, { status: 400 });
  }

  const conflict = await prisma.user.findFirst({
    where: { username: body.username, NOT: { id: Number(id) } },
  });
  if (conflict) {
    return NextResponse.json({ error: "Username sudah digunakan." }, { status: 409 });
  }

  const updateData: Record<string, unknown> = {
    name: body.name,
    username: body.username,
    role: body.role === "ADMIN" ? "ADMIN" : "EDITOR",
  };

  if (body.password) {
    updateData.password = await bcrypt.hash(body.password, 10);
  }

  const user = await prisma.user.update({
    where: { id: Number(id) },
    data: updateData,
    select: { id: true, name: true, username: true, role: true },
  });

  return NextResponse.json(user);
}

export async function DELETE(_req: NextRequest, { params }: Context) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  if (session.id === Number(id)) {
    return NextResponse.json({ error: "Tidak dapat menghapus akun sendiri." }, { status: 400 });
  }

  await prisma.user.delete({ where: { id: Number(id) } });
  return NextResponse.json({ ok: true });
}
