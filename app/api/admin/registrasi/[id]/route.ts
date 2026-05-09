import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { getSession } from "@/lib/auth"
import { updateSheetStatus } from "@/lib/sheets"

interface Context { params: Promise<{ id: string }> }

export async function GET(_req: NextRequest, { params }: Context) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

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
  const session = await getSession()
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { id } = await params
  const body = await req.json()
  const { status, paymentNote } = body

  const existing = await prisma.registration.findUnique({ where: { id: Number(id) } })
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 })

  const updated = await prisma.registration.update({
    where: { id: Number(id) },
    data: {
      ...(status ? { status } : {}),
      ...(paymentNote !== undefined ? { paymentNote } : {}),
      ...(status === "CONFIRMED" && !existing.confirmedAt ? { confirmedAt: new Date() } : {}),
    },
    include: { programPeriod: true },
  })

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
