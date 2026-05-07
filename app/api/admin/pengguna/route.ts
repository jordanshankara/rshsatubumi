import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import bcrypt from "bcryptjs";

export async function GET() {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const users = await prisma.user.findMany({
    orderBy: { createdAt: "asc" },
    select: { id: true, name: true, username: true, role: true, createdAt: true },
  });

  return NextResponse.json(users);
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  if (!body?.name || !body?.username || !body?.password) {
    return NextResponse.json({ error: "Nama, username, dan password wajib diisi." }, { status: 400 });
  }

  const exists = await prisma.user.findUnique({ where: { username: body.username } });
  if (exists) {
    return NextResponse.json({ error: "Username sudah digunakan." }, { status: 409 });
  }

  const hashed = await bcrypt.hash(body.password, 10);
  const user = await prisma.user.create({
    data: {
      name: body.name,
      username: body.username,
      password: hashed,
      role: body.role === "ADMIN" ? "ADMIN" : "EDITOR",
    },
    select: { id: true, name: true, username: true, role: true },
  });

  return NextResponse.json(user, { status: 201 });
}
