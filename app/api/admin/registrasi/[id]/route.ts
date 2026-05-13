import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { requireAdmin } from "@/lib/auth"
import { updateSheetStatus } from "@/lib/sheets"
import { syncRegistrationInvoice } from "@/lib/registrationInvoice"

const VALID_STATUSES = ["PENDING_PAYMENT", "CONFIRMED", "FULLY_PAID", "CANCELLED"]

interface Context { params: Promise<{ id: string }> }

export async function GET(_req: NextRequest, { params }: Context) {
  const authError = await requireAdmin()
  if (authError) return authError

  const { id } = await params
  const registration = await prisma.registration.findUnique({
    where: { id: Number(id) },
    include: { programPeriod: true },
  })

  if (!registration) return NextResponse.json({ error: "Not found" }, { status: 404 })

  return NextResponse.json({
    ...registration,
    healthComplaints: JSON.parse(registration.healthComplaints || "[]"),
  })
}

export async function PUT(req: NextRequest, { params }: Context) {
  const authError = await requireAdmin()
  if (authError) return authError

  const { id } = await params
  const body = await req.json()
  const { status, paymentNote } = body

  // Input validation
  if (status !== undefined && !VALID_STATUSES.includes(status)) {
    return NextResponse.json({ error: "Status tidak valid." }, { status: 400 })
  }
  if (paymentNote !== undefined && typeof paymentNote !== "string") {
    return NextResponse.json({ error: "Catatan harus berupa teks." }, { status: 400 })
  }

  const existing = await prisma.registration.findUnique({ where: { id: Number(id) } })
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 })

  if (status && status !== existing.status) {
    const VALID_TRANSITIONS: Record<string, string[]> = {
      PENDING_PAYMENT: ["CONFIRMED", "CANCELLED"],
      CONFIRMED:       ["FULLY_PAID", "CANCELLED"],
      FULLY_PAID:      [],
      CANCELLED:       [],
    }
    if (!VALID_TRANSITIONS[existing.status]?.includes(status)) {
      return NextResponse.json(
        { error: `Tidak dapat mengubah status dari ${existing.status} ke ${status}.` },
        { status: 400 }
      )
    }
  }

  const updated = await prisma.registration.update({
    where: { id: Number(id) },
    data: {
      ...(status ? { status } : {}),
      ...(paymentNote !== undefined ? { paymentNote } : {}),
      ...((status === "CONFIRMED" || status === "FULLY_PAID") && !existing.confirmedAt ? { confirmedAt: new Date() } : {}),
    },
    include: { programPeriod: true },
  })

  // Sync invoice record
  syncRegistrationInvoice(Number(id)).catch((err) => console.error("Invoice sync failed:", err))

  // Sync status to Google Sheets
  if (status && updated.sheetsRowId) {
    try {
      await updateSheetStatus(updated.sheetsRowId, status)
    } catch (err) {
      console.error("Sheets update failed:", err)
    }
  }

  return NextResponse.json({
    ...updated,
    healthComplaints: JSON.parse(updated.healthComplaints || "[]"),
  })
}
