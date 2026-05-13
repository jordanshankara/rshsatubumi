import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { requireAdmin } from "@/lib/auth"

const ALLOWED_KEYS = [
  "notification_emails",
  "whatsapp_cs",
  "bank_account_number",
  "bank_account_name",
  "bank_name",
]

export async function GET() {
  const authError = await requireAdmin()
  if (authError) return authError

  const settings = await prisma.siteSetting.findMany()
  const map: Record<string, string> = {}
  for (const s of settings) map[s.key] = s.value
  return NextResponse.json(map)
}

export async function PUT(req: NextRequest) {
  const authError = await requireAdmin()
  if (authError) return authError

  const body = await req.json()
  const updates = Object.entries(body as Record<string, string>)

  // Reject any disallowed keys
  const invalid = updates.filter(([key]) => !ALLOWED_KEYS.includes(key))
  if (invalid.length > 0) {
    return NextResponse.json(
      { error: `Key tidak diizinkan: ${invalid.map(([k]) => k).join(", ")}` },
      { status: 400 }
    )
  }

  // Validate values are non-empty strings
  for (const [key, value] of updates) {
    if (typeof value !== "string") {
      return NextResponse.json({ error: `Nilai untuk "${key}" harus berupa teks.` }, { status: 400 })
    }
  }

  await Promise.all(
    updates.map(([key, value]) =>
      prisma.siteSetting.upsert({
        where: { key },
        update: { value: value.trim() },
        create: { key, value: value.trim() },
      })
    )
  )

  return NextResponse.json({ success: true })
}
