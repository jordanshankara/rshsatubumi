import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { signToken, cookieName, checkRateLimit, resetRateLimit } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") ?? req.headers.get("x-real-ip") ?? "unknown";

  const { allowed, remaining } = checkRateLimit(ip);
  if (!allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak percobaan login. Coba lagi dalam 15 menit." },
      { status: 429 }
    );
  }

  const body = await req.json().catch(() => null);
  if (!body?.username || !body?.password) {
    return NextResponse.json({ error: "Username dan password wajib diisi." }, { status: 400 });
  }

  // Verify Turnstile token
  if (!body.turnstileToken) {
    return NextResponse.json({ error: "Verifikasi CAPTCHA diperlukan." }, { status: 400 });
  }
  const tsRes = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      secret: process.env.TURNSTILE_SECRET_KEY,
      response: body.turnstileToken,
    }),
  });
  const tsData = await tsRes.json();
  if (!tsData.success) {
    return NextResponse.json({ error: "Verifikasi CAPTCHA gagal. Silakan coba lagi." }, { status: 400 });
  }

  const user = await prisma.user.findUnique({ where: { username: body.username } });
  if (!user) {
    return NextResponse.json({ error: "Username atau password salah." }, { status: 401 });
  }

  const valid = await bcrypt.compare(body.password, user.password);
  if (!valid) {
    return NextResponse.json(
      { error: "Username atau password salah.", remaining },
      { status: 401 }
    );
  }

  resetRateLimit(ip);

  const token = signToken({ id: user.id, username: user.username, name: user.name, role: user.role });

  const res = NextResponse.json({ ok: true, role: user.role });
  res.cookies.set(cookieName(), token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });

  return res;
}
