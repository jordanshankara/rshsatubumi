import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { requireAdmin } from "@/lib/auth"
import { syncRegistrationInvoice } from "@/lib/registrationInvoice"

interface Context { params: Promise<{ id: string }> }

export async function POST(req: NextRequest, { params }: Context) {
  const authError = await requireAdmin()
  if (authError) return authError

  const { id } = await params
  const regId = Number(id)
  if (isNaN(regId)) return NextResponse.json({ error: "ID tidak valid" }, { status: 400 })

  const body = await req.json().catch(() => null)
  const { periodId } = body ?? {}
  if (!periodId || typeof periodId !== "number") {
    return NextResponse.json({ error: "periodId wajib diisi." }, { status: 400 })
  }

  const registration = await prisma.registration.findUnique({
    where: { id: regId },
    select: { id: true, programPeriodId: true, status: true },
  })
  if (!registration) return NextResponse.json({ error: "Registrasi tidak ditemukan." }, { status: 404 })
  if (registration.status === "CANCELLED") {
    return NextResponse.json({ error: "Registrasi yang dibatalkan tidak dapat dijadwalkan ulang." }, { status: 400 })
  }
  if (registration.programPeriodId === periodId) {
    return NextResponse.json({ error: "Peserta sudah terdaftar di periode ini." }, { status: 400 })
  }

  const period = await prisma.programPeriod.findUnique({ where: { id: periodId } })
  if (!period) return NextResponse.json({ error: "Periode tidak ditemukan." }, { status: 404 })
  if (!period.isActive) return NextResponse.json({ error: "Periode tidak aktif." }, { status: 400 })

  const filled = await prisma.registration.count({
    where: { programPeriodId: periodId, status: { not: "CANCELLED" } },
  })
  if (filled >= period.quota) {
    return NextResponse.json({ error: "Kuota periode ini sudah penuh." }, { status: 400 })
  }

  const updated = await prisma.registration.update({
    where: { id: regId },
    data: { programPeriodId: periodId },
    include: { programPeriod: true },
  })

  try {
    await syncRegistrationInvoice(regId)
  } catch (err) {
    console.error("Invoice sync failed after reschedule:", err)
    return NextResponse.json(
      { ...updated, healthComplaints: JSON.parse(updated.healthComplaints || "[]"), invoiceSyncFailed: true },
      { status: 200 }
    )
  }

  return NextResponse.json({
    ...updated,
    healthComplaints: JSON.parse(updated.healthComplaints || "[]"),
  })
}
