import { NextResponse } from "next/server"
import { prisma } from "@/lib/db"

// Public keys safe to expose without auth
const SAFE_PUBLIC_KEYS = [
  "whatsapp_cs",
  "bank_account_number",
  "bank_account_name",
  "bank_name",
]

export async function GET() {
  const settings = await prisma.siteSetting.findMany({
    where: { key: { in: SAFE_PUBLIC_KEYS } },
  })

  const map: Record<string, string> = {}
  for (const s of settings) map[s.key] = s.value

  return NextResponse.json(map)
}
