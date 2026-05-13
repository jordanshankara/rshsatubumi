import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { updateSheetStatus } from "@/lib/sheets"
import { checkConfirmRateLimit } from "@/lib/auth"
import { syncRegistrationInvoice } from "@/lib/registrationInvoice"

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

  const period = await prisma.programPeriod.findUnique({ where: { id: registration.programPeriodId } })
  if (!period?.isActive) {
    return NextResponse.json(
      { error: "Periode program tidak lagi aktif. Silakan hubungi tim kami." },
      { status: 400 }
    )
  }

  if (registration.status === "CONFIRMED" || registration.status === "FULLY_PAID") {
    syncRegistrationInvoice(registration.id).catch((err) => console.error("Invoice sync failed:", err))
    return NextResponse.json({ success: true, alreadyConfirmed: true, status: registration.status })
  }

  await prisma.registration.update({
    where: { id: registration.id },
    data: { status: "CONFIRMED", confirmedAt: new Date() },
  })

  syncRegistrationInvoice(registration.id).catch((err) => console.error("Invoice sync failed:", err))

  if (registration.sheetsRowId) {
    try {
      await updateSheetStatus(registration.sheetsRowId, "CONFIRMED")
    } catch (err) {
      console.error("Sheets update failed:", err)
    }
  }

  return NextResponse.json({ success: true, status: "CONFIRMED" })
}
