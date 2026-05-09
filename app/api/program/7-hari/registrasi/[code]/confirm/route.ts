import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { updateSheetStatus } from "@/lib/sheets"
import { checkConfirmRateLimit } from "@/lib/auth"

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ code: string }> }
) {
  // Rate limiting per IP
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown"
  const { allowed } = checkConfirmRateLimit(ip)
  if (!allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak percobaan. Silakan coba lagi dalam 15 menit." },
      { status: 429 }
    )
  }

  const { code } = await params
  const registrationCode = String(code).trim().toUpperCase()

  const registration = await prisma.registration.findUnique({
    where: { registrationCode },
  })

  if (!registration) {
    return NextResponse.json({ error: "Kode pendaftaran tidak ditemukan." }, { status: 404 })
  }

  if (registration.status === "CANCELLED") {
    return NextResponse.json(
      { error: "Pendaftaran ini telah dibatalkan dan tidak dapat dikonfirmasi." },
      { status: 400 }
    )
  }

  if (registration.status === "CONFIRMED") {
    return NextResponse.json({ success: true, alreadyConfirmed: true })
  }

  await prisma.registration.update({
    where: { id: registration.id },
    data: { status: "CONFIRMED", confirmedAt: new Date() },
  })

  if (registration.sheetsRowId) {
    try {
      await updateSheetStatus(registration.sheetsRowId, "CONFIRMED")
    } catch (err) {
      console.error("Sheets update failed:", err)
    }
  }

  return NextResponse.json({ success: true })
}
